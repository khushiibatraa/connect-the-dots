export async function createRoom({ playerName, designId, difficulty }) {
  const res = await fetch('/api/rooms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerName, designId, difficulty }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not create room');
  return data;
}

export async function joinRoom({ code, playerName }) {
  const res = await fetch('/api/rooms/join', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, playerName }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not join room');
  return data;
}

export async function fetchRoomState({ code, playerId }) {
  const res = await fetch(
    `/api/rooms/${code}/state?playerId=${encodeURIComponent(playerId)}`
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not restore room');
  return data;
}

export async function setReady({ code, playerId, ready }) {
  const res = await fetch(`/api/rooms/${code}/ready`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId, ready }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not update ready state');
  return data;
}

export async function submitStageAnswer({ code, playerId, optionIndex }) {
  const res = await fetch(`/api/rooms/${code}/stage-answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId, optionIndex }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not submit answer');
  return data;
}

export async function submitStageGuess({ code, playerId, optionIndex }) {
  const res = await fetch(`/api/rooms/${code}/stage-guess`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId, optionIndex }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not submit guess');
  return data;
}

export async function submitStageContinue({ code, playerId }) {
  const res = await fetch(`/api/rooms/${code}/stage-continue`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not confirm continue');
  return data;
}

export async function advanceToResults({ code, playerId }) {
  const res = await fetch(`/api/rooms/${code}/advance-results`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not advance to results');
  return data;
}

export async function playAgain({ code, playerId }) {
  const res = await fetch(`/api/rooms/${code}/play-again`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not restart game');
  return data;
}

export function subscribeToRoom({ code, playerId, onState, onError }) {
  const source = new EventSource(
    `/api/rooms/${code}/events?playerId=${encodeURIComponent(playerId)}`
  );
  source.onmessage = (event) => {
    try {
      const payload = JSON.parse(event.data);
      if (payload.type === 'state' && payload.state) {
        onState(payload.state);
      }
    } catch {
      // ignore malformed keepalive
    }
  };
  source.onerror = () => {
    if (onError) onError();
  };
  return () => source.close();
}
