import { useState, useEffect } from 'react';
import { socket } from '../lib/socket';
import { GameState } from '../types';

export default function useGame(roomId: string | null) {
  const [gameState, setGameState] = useState<GameState>({ players: [], targets: [], timer: 60, score: 0 });

  useEffect(() => {
    if (!roomId) return;

    socket.emit('join_room', { roomId });

    const handleGameState = (data: GameState) => {
      setGameState(data);
    };

    socket.on('room_state', handleGameState);

    socket.on('score_update', ({ playerId, score }) => {
      setGameState((prevState) => ({
        ...prevState,
        players: prevState.players.map((p) =>
          p.id === playerId ? { ...p, score } : p
        ),
      }));
    });

    socket.on('game_over', () => {
      alert('Game Over!');
      setGameState({ players: [], targets: [], timer: 60, score: 0 });
    });

    return () => {
      socket.off('room_state', handleGameState);
    };
  }, [roomId]);

  return { gameState };
}
