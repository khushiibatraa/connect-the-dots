import { getConstellationReveal, CONSTELLATIONS } from './constellations.js';
import { selectQuestions } from './questions.js';

const DIFFICULTY_CONFIG = {
  easy: { questionsPerPlayer: 6, label: 'Easy' },
  medium: { questionsPerPlayer: 8, label: 'Medium' },
  hard: { questionsPerPlayer: 12, label: 'Hard' },
};

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateRoomCode(existing) {
  let code = '';
  do {
    code = '';
    for (let i = 0; i < 6; i++) {
      code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
  } while (existing.has(code));
  return code;
}

function generatePlayerId() {
  return 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

/**
 * Generates an abstract 3D star cluster for gameplay so the hidden
 * constellation silhouette is completely concealed until the reveal.
 */
function generateAbstractStars(count) {
  const stars = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const radius = 0.75 + Math.sqrt(t) * 1.45;
    const angle = i * goldenAngle + (Math.random() - 0.5) * 0.35;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.85 + (Math.random() - 0.5) * 0.25;
    const z = (Math.random() - 0.5) * 0.7;
    stars.push({
      id: i,
      position: [Number(x.toFixed(3)), Number(y.toFixed(3)), Number(z.toFixed(3))],
      lit: false,
      litBy: null,
    });
  }
  return stars;
}

function createEmptyRounds(count) {
  return Array.from({ length: count }, () => ({
    answers: {},
    guesses: {},
    continues: {},
    revealSummary: null,
  }));
}

function sanitizeRoomForPlayer(room, playerId) {
  const partner = room.players.find((p) => p.id !== playerId) || null;
  const totalGuesses = room.questionsPerPlayer * 2;
  const currentRound = room.rounds[room.roundIndex] || null;
  const currentQuestion =
    room.phase === 'playing' && room.questions[room.roundIndex]
      ? room.questions[room.roundIndex]
      : null;

  const unlockedCount = room.abstractStars.filter((s) => s.lit).length;

  let revealData = null;
  if (room.phase === 'reveal' || room.phase === 'results') {
    revealData = getConstellationReveal(room.secretDesignId, unlockedCount, totalGuesses);
  }

  return {
    code: room.code,
    phase: room.phase, // 'waiting' | 'playing' | 'reveal' | 'results'
    difficulty: room.difficulty,
    questionsPerPlayer: room.questionsPerPlayer,
    totalGuesses,
    roundIndex: room.roundIndex,
    stage: room.stage, // 'answer' | 'guess' | 'round_reveal'
    currentQuestion,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      isHost: p.isHost,
      ready: p.ready,
      score: p.score,
    })),
    // Per-round private status flags (never expose raw answers/guesses before round_reveal)
    myAnswerSubmitted: currentRound ? currentRound.answers[playerId] !== undefined : false,
    partnerAnswerSubmitted:
      currentRound && partner ? currentRound.answers[partner.id] !== undefined : false,
    myGuessSubmitted: currentRound ? currentRound.guesses[playerId] !== undefined : false,
    partnerGuessSubmitted:
      currentRound && partner ? currentRound.guesses[partner.id] !== undefined : false,
    myContinueConfirmed: currentRound ? Boolean(currentRound.continues[playerId]) : false,
    partnerContinueConfirmed:
      currentRound && partner ? Boolean(currentRound.continues[partner.id]) : false,
    roundReveal:
      room.phase === 'playing' && room.stage === 'round_reveal' && currentRound
        ? currentRound.revealSummary
        : null,
    abstractStars: room.abstractStars,
    abstractEdges: room.abstractEdges,
    unlockedCount,
    revealThreshold: Math.ceil(totalGuesses * 0.55),
    revealData,
  };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 1e6) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export function createGameServerMiddleware() {
  const rooms = new Map();

  function broadcastRoom(room) {
    for (const client of room.clients) {
      if (client.res.writableEnded) {
        room.clients.delete(client);
        continue;
      }
      const state = sanitizeRoomForPlayer(room, client.playerId);
      client.res.write(`data: ${JSON.stringify({ type: 'state', state })}\n\n`);
    }
  }

  return async function gameMiddleware(req, res, next) {
    if (!req.url || !req.url.startsWith('/api/rooms')) {
      return next();
    }

    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;

    try {
      // POST /api/rooms - Create a new room
      if (req.method === 'POST' && pathname === '/api/rooms') {
        const body = await readJsonBody(req);
        const playerName = String(body.playerName || '').trim().slice(0, 24);
        const designId = CONSTELLATIONS[body.designId] ? body.designId : 'heart';
        const difficultyKey = DIFFICULTY_CONFIG[body.difficulty] ? body.difficulty : 'medium';

        if (!playerName) {
          return sendJson(res, 400, { error: 'Please enter your name.' });
        }

        const { questionsPerPlayer } = DIFFICULTY_CONFIG[difficultyKey];
        const code = generateRoomCode(rooms);
        const playerId = generatePlayerId();
        const totalGuesses = questionsPerPlayer * 2;

        const room = {
          code,
          phase: 'waiting',
          difficulty: difficultyKey,
          questionsPerPlayer,
          secretDesignId: designId,
          questions: selectQuestions(questionsPerPlayer),
          players: [
            {
              id: playerId,
              name: playerName,
              isHost: true,
              ready: false,
              score: 0,
            },
          ],
          roundIndex: 0,
          stage: 'answer',
          rounds: createEmptyRounds(questionsPerPlayer),
          abstractStars: generateAbstractStars(totalGuesses),
          abstractEdges: [],
          clients: new Set(),
        };

        rooms.set(code, room);
        return sendJson(res, 201, {
          code,
          playerId,
          state: sanitizeRoomForPlayer(room, playerId),
        });
      }

      // POST /api/rooms/join - Join an existing room
      if (req.method === 'POST' && pathname === '/api/rooms/join') {
        const body = await readJsonBody(req);
        const code = String(body.code || '').trim().toUpperCase();
        const playerName = String(body.playerName || '').trim().slice(0, 24);

        if (!playerName) {
          return sendJson(res, 400, { error: 'Please enter your name.' });
        }
        if (code.length !== 6) {
          return sendJson(res, 400, { error: 'Enter a valid 6-character room code.' });
        }

        const room = rooms.get(code);
        if (!room) {
          return sendJson(res, 404, { error: 'No universe found with that room code.' });
        }
        if (room.players.length >= 2) {
          return sendJson(res, 409, { error: 'This universe already has two explorers.' });
        }

        const playerId = generatePlayerId();
        room.players.push({
          id: playerId,
          name: playerName,
          isHost: false,
          ready: false,
          score: 0,
        });

        broadcastRoom(room);
        return sendJson(res, 200, {
          code,
          playerId,
          state: sanitizeRoomForPlayer(room, playerId),
        });
      }

      // Match /api/rooms/:code/...
      const match = pathname.match(
        /^\/api\/rooms\/([A-Z0-9]{6})\/(state|events|ready|stage-answer|stage-guess|stage-continue|advance-results|play-again)$/i
      );
      if (!match) {
        return sendJson(res, 404, { error: 'Endpoint not found.' });
      }

      const code = match[1].toUpperCase();
      const action = match[2];
      const room = rooms.get(code);

      if (!room) {
        return sendJson(res, 404, { error: 'Room not found.' });
      }

      // GET /api/rooms/:code/state
      if (req.method === 'GET' && action === 'state') {
        const playerId = url.searchParams.get('playerId') || '';
        const isMember = room.players.some((p) => p.id === playerId);
        if (!isMember) {
          return sendJson(res, 403, { error: 'Session expired or not a member of this room.' });
        }
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      // GET /api/rooms/:code/events (SSE)
      if (req.method === 'GET' && action === 'events') {
        const playerId = url.searchParams.get('playerId') || '';
        res.writeHead(200, {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        });

        const client = { playerId, res };
        room.clients.add(client);

        const initialState = sanitizeRoomForPlayer(room, playerId);
        res.write(`data: ${JSON.stringify({ type: 'state', state: initialState })}\n\n`);

        const keepAlive = setInterval(() => {
          if (!res.writableEnded) {
            res.write(': ping\n\n');
          }
        }, 15000);

        req.on('close', () => {
          clearInterval(keepAlive);
          room.clients.delete(client);
        });
        return;
      }

      const body = await readJsonBody(req);
      const playerId = String(body.playerId || '');
      const player = room.players.find((p) => p.id === playerId);
      if (!player) {
        return sendJson(res, 403, { error: 'You are not a member of this room.' });
      }

      // POST /api/rooms/:code/ready
      if (req.method === 'POST' && action === 'ready') {
        if (room.phase !== 'waiting') {
          return sendJson(res, 400, { error: 'Game already started.' });
        }
        player.ready = Boolean(body.ready);
        if (room.players.length === 2 && room.players.every((p) => p.ready)) {
          room.phase = 'playing';
          room.roundIndex = 0;
          room.stage = 'answer';
        }
        broadcastRoom(room);
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      // POST /api/rooms/:code/stage-answer (Stage 1: Both players answer simultaneously)
      if (req.method === 'POST' && action === 'stage-answer') {
        if (room.phase !== 'playing' || room.stage !== 'answer') {
          return sendJson(res, 400, { error: 'Not currently in the answer stage.' });
        }
        const round = room.rounds[room.roundIndex];
        if (round.answers[playerId] !== undefined) {
          return sendJson(res, 409, { error: 'Your answer for this question is already locked.' });
        }

        const optionIndex = Number(body.optionIndex);
        const currentQuestion = room.questions[room.roundIndex];
        if (
          !Number.isInteger(optionIndex) ||
          optionIndex < 0 ||
          optionIndex >= (currentQuestion?.options?.length || 4)
        ) {
          return sendJson(res, 400, { error: 'Invalid option selected.' });
        }

        round.answers[playerId] = optionIndex;

        if (room.players.every((p) => round.answers[p.id] !== undefined)) {
          room.stage = 'guess';
        }

        broadcastRoom(room);
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      // POST /api/rooms/:code/stage-guess (Stage 2: Both players guess simultaneously)
      if (req.method === 'POST' && action === 'stage-guess') {
        if (room.phase !== 'playing' || room.stage !== 'guess') {
          return sendJson(res, 400, { error: 'Not currently in the guessing stage.' });
        }
        const round = room.rounds[room.roundIndex];
        if (round.guesses[playerId] !== undefined) {
          return sendJson(res, 409, { error: 'Your guess for this question is already locked.' });
        }

        const optionIndex = Number(body.optionIndex);
        const currentQuestion = room.questions[room.roundIndex];
        if (
          !Number.isInteger(optionIndex) ||
          optionIndex < 0 ||
          optionIndex >= (currentQuestion?.options?.length || 4)
        ) {
          return sendJson(res, 400, { error: 'Invalid option selected.' });
        }

        round.guesses[playerId] = optionIndex;

        // Evaluate both guesses simultaneously only when both exist
        if (room.players.every((p) => round.guesses[p.id] !== undefined)) {
          const [p0, p1] = room.players;
          const p0GuessCorrect = round.guesses[p0.id] === round.answers[p1.id];
          const p1GuessCorrect = round.guesses[p1.id] === round.answers[p0.id];

          const newlyLitStarIds = [];

          const illuminateNextStar = (guesserId) => {
            const nextStar = room.abstractStars.find((s) => !s.lit);
            if (!nextStar) return;
            nextStar.lit = true;
            nextStar.litBy = guesserId;
            newlyLitStarIds.push(nextStar.id);
            const litStars = room.abstractStars.filter((s) => s.lit && s.id !== nextStar.id);
            if (litStars.length > 0) {
              const prevStar = litStars[litStars.length - 1];
              room.abstractEdges.push([prevStar.id, nextStar.id]);
            }
          };

          if (p0GuessCorrect) {
            p0.score += 1;
            illuminateNextStar(p0.id);
          }
          if (p1GuessCorrect) {
            p1.score += 1;
            illuminateNextStar(p1.id);
          }

          round.revealSummary = {
            roundIndex: room.roundIndex,
            outcomes: [
              {
                subjectId: p0.id,
                subjectName: p0.name,
                actualAnswerIndex: round.answers[p0.id],
                guesserId: p1.id,
                guesserName: p1.name,
                guessIndex: round.guesses[p1.id],
                isCorrect: p1GuessCorrect,
              },
              {
                subjectId: p1.id,
                subjectName: p1.name,
                actualAnswerIndex: round.answers[p1.id],
                guesserId: p0.id,
                guesserName: p0.name,
                guessIndex: round.guesses[p0.id],
                isCorrect: p0GuessCorrect,
              },
            ],
            newlyLitStarIds,
            timestamp: Date.now(),
          };

          room.stage = 'round_reveal';
        }

        broadcastRoom(room);
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      // POST /api/rooms/:code/stage-continue (Stage 3: Both players confirm to advance)
      if (req.method === 'POST' && action === 'stage-continue') {
        if (room.phase !== 'playing' || room.stage !== 'round_reveal') {
          return sendJson(res, 400, { error: 'Not currently in the reveal stage.' });
        }
        const round = room.rounds[room.roundIndex];
        round.continues[playerId] = true;

        if (room.players.every((p) => round.continues[p.id])) {
          if (room.roundIndex + 1 < room.questionsPerPlayer) {
            room.roundIndex += 1;
            room.stage = 'answer';
          } else {
            room.phase = 'reveal';
          }
        }

        broadcastRoom(room);
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      // POST /api/rooms/:code/advance-results
      if (req.method === 'POST' && action === 'advance-results') {
        if (room.phase === 'reveal') {
          room.phase = 'results';
          broadcastRoom(room);
        }
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      // POST /api/rooms/:code/play-again
      if (req.method === 'POST' && action === 'play-again') {
        const designKeys = Object.keys(CONSTELLATIONS);
        const randomDesign = designKeys[Math.floor(Math.random() * designKeys.length)];
        room.secretDesignId = CONSTELLATIONS[body.designId] ? body.designId : randomDesign;
        room.phase = 'waiting';
        room.roundIndex = 0;
        room.stage = 'answer';
        room.questions = selectQuestions(room.questionsPerPlayer);
        room.rounds = createEmptyRounds(room.questionsPerPlayer);
        room.abstractStars = generateAbstractStars(room.questionsPerPlayer * 2);
        room.abstractEdges = [];
        room.players.forEach((p) => {
          p.ready = false;
          p.score = 0;
        });
        broadcastRoom(room);
        return sendJson(res, 200, { state: sanitizeRoomForPlayer(room, playerId) });
      }

      return sendJson(res, 405, { error: 'Method not allowed.' });
    } catch (err) {
      return sendJson(res, 500, { error: err.message || 'Internal server error' });
    }
  };
}
