import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import CosmicScene from './components/3d/CosmicScene';
import LandingScreen from './components/ui/LandingScreen';
import CreateRoomScreen from './components/ui/CreateRoomScreen';
import JoinRoomScreen from './components/ui/JoinRoomScreen';
import WaitingLobbyScreen from './components/ui/WaitingLobbyScreen';
import GameplayScreen from './components/ui/GameplayScreen';
import RevealOverlay from './components/ui/RevealOverlay';
import ResultsScreen from './components/ui/ResultsScreen';
import {
  advanceToResults,
  createRoom,
  fetchRoomState,
  joinRoom,
  playAgain,
  setReady,
  submitStageAnswer,
  submitStageContinue,
  submitStageGuess,
  subscribeToRoom,
} from './services/roomApi';
import { sound } from './utils/sound';

const SESSION_KEY = 'ctd_session';

function saveSession(code, playerId) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ code, playerId }));
  } catch {
    // ignore storage errors
  }
}

function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export default function App() {
  const [route, setRoute] = useState('landing'); // 'landing' | 'create' | 'join' | 'room'
  const [roomCode, setRoomCode] = useState('');
  const [playerId, setPlayerId] = useState('');
  const [roomState, setRoomState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Portal & gameplay 3D feedback states
  const [portalCharge, setPortalCharge] = useState(0);
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalError, setPortalError] = useState(false);
  const [pulseStarId, setPulseStarId] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  const lastRevealTimestampRef = useRef(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Restore session on browser refresh so players return to exact question & stage
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed?.code || !parsed?.playerId) return;

      fetchRoomState({ code: parsed.code, playerId: parsed.playerId })
        .then((data) => {
          setRoomCode(parsed.code);
          setPlayerId(parsed.playerId);
          setRoomState(data.state);
          setRoute('room');
        })
        .catch(() => {
          clearSession();
        });
    } catch {
      clearSession();
    }
  }, []);

  // Subscribe to SSE room updates
  useEffect(() => {
    if (!roomCode || !playerId || route !== 'room') return;
    const unsubscribe = subscribeToRoom({
      code: roomCode,
      playerId,
      onState: (nextState) => {
        setRoomState(nextState);
      },
      onError: () => {
        // SSE auto-reconnects; keep UI calm
      },
    });
    return unsubscribe;
  }, [roomCode, playerId, route]);

  // Trigger audio + star pulse when Stage 3 round_reveal arrives
  useEffect(() => {
    const rev = roomState?.roundReveal;
    if (!rev || rev.timestamp === lastRevealTimestampRef.current) return;
    lastRevealTimestampRef.current = rev.timestamp;

    const anyCorrect = rev.outcomes?.some((o) => o.isCorrect);
    if (anyCorrect) {
      sound.playCorrect();
      if (rev.newlyLitStarIds?.length > 0) {
        setPulseStarId(rev.newlyLitStarIds[0]);
        setTimeout(() => setPulseStarId(null), 1600);
      }
    } else {
      sound.playIncorrect();
    }
  }, [roomState?.roundReveal]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.setEnabled(next);
  };

  const activeScreen = route === 'room' && roomState ? roomState.phase : route;

  const handleCreateRoom = async ({ playerName, designId, difficulty }) => {
    setLoading(true);
    setError('');
    try {
      const data = await createRoom({ playerName, designId, difficulty });
      saveSession(data.code, data.playerId);
      setRoomCode(data.code);
      setPlayerId(data.playerId);
      setRoomState(data.state);
      setRoute('room');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async ({ code, playerName }) => {
    setLoading(true);
    setError('');
    setPortalError(false);
    try {
      const data = await joinRoom({ code, playerName });
      saveSession(data.code, data.playerId);
      setPortalOpen(true);
      sound.playStarPulse();
      setTimeout(() => {
        setRoomCode(data.code);
        setPlayerId(data.playerId);
        setRoomState(data.state);
        setPortalOpen(false);
        setRoute('room');
      }, 650);
    } catch (err) {
      setPortalError(true);
      sound.playIncorrect();
      setError(err.message);
      setTimeout(() => setPortalError(false), 900);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleReady = async (ready) => {
    setLoading(true);
    try {
      const data = await setReady({ code: roomCode, playerId, ready });
      setRoomState(data.state);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitStageAnswer = async (optionIndex) => {
    setLoading(true);
    try {
      const data = await submitStageAnswer({ code: roomCode, playerId, optionIndex });
      setRoomState(data.state);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitStageGuess = async (optionIndex) => {
    setLoading(true);
    try {
      const data = await submitStageGuess({ code: roomCode, playerId, optionIndex });
      setRoomState(data.state);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleContinueRound = async () => {
    setLoading(true);
    try {
      const data = await submitStageContinue({ code: roomCode, playerId });
      setRoomState(data.state);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdvanceResults = async () => {
    setLoading(true);
    try {
      const data = await advanceToResults({ code: roomCode, playerId });
      setRoomState(data.state);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAgain = async () => {
    setLoading(true);
    try {
      const data = await playAgain({ code: roomCode, playerId });
      setRoomState(data.state);
    } finally {
      setLoading(false);
    }
  };

  const handleReturnHome = () => {
    clearSession();
    setRoomCode('');
    setPlayerId('');
    setRoomState(null);
    setError('');
    setPortalCharge(0);
    setRoute('landing');
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-[#F7F0EC]">
      {/* Persistent interactive 3D celestial environment */}
      <CosmicScene
        screen={activeScreen}
        roomState={roomState}
        portalCharge={portalCharge}
        portalOpen={portalOpen}
        portalError={portalError}
        pulseStarId={pulseStarId}
        isMobile={isMobile}
      />

      {/* Subtle top-right sound toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundEnabled ? 'Mute celestial audio' : 'Enable celestial audio'}
        className="fixed top-4 right-4 z-50 celestial-pill p-2.5 rounded-full text-[#A99ACB] hover:text-[#F7F0EC] hover:border-[#EA9AB8]/50 transition-colors"
      >
        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>

      {/* Active Game Screen */}
      {activeScreen === 'landing' && (
        <LandingScreen
          onCreateRoom={() => {
            setError('');
            setRoute('create');
          }}
          onJoinRoom={() => {
            setError('');
            setPortalCharge(0);
            setRoute('join');
          }}
        />
      )}

      {activeScreen === 'create' && (
        <CreateRoomScreen
          onBack={() => setRoute('landing')}
          onCreate={handleCreateRoom}
          loading={loading}
          serverError={error}
        />
      )}

      {activeScreen === 'join' && (
        <JoinRoomScreen
          onBack={() => setRoute('landing')}
          onJoin={handleJoinRoom}
          onCodeProgress={setPortalCharge}
          loading={loading}
          serverError={error}
        />
      )}

      {activeScreen === 'waiting' && roomState && (
        <WaitingLobbyScreen
          roomState={roomState}
          playerId={playerId}
          onToggleReady={handleToggleReady}
          loading={loading}
        />
      )}

      {activeScreen === 'playing' && roomState && (
        <GameplayScreen
          roomState={roomState}
          playerId={playerId}
          onSubmitAnswer={handleSubmitStageAnswer}
          onSubmitGuess={handleSubmitStageGuess}
          onContinueRound={handleContinueRound}
          loading={loading}
        />
      )}

      {activeScreen === 'reveal' && roomState && (
        <RevealOverlay
          roomState={roomState}
          onContinue={handleAdvanceResults}
          loading={loading}
        />
      )}

      {activeScreen === 'results' && roomState && (
        <ResultsScreen
          roomState={roomState}
          playerId={playerId}
          onPlayAgain={handlePlayAgain}
          onReturnHome={handleReturnHome}
          loading={loading}
        />
      )}
    </div>
  );
}
