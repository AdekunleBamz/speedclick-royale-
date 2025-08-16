import { Server, Socket } from 'socket.io';
import { z } from 'zod';
import prisma from './prisma';
import { calculateScore } from './scoring';
import { GameState, Player } from './types';

const joinRoomSchema = z.object({
  roomId: z.string(),
});

const scoreUpdateSchema = z.object({
  targetId: z.string(),
  timestamp: z.number(),
});

const gameRooms = new Map<string, GameState>();

export function initSockets(io: Server) {
  io.on('connection', (socket: Socket) => {
    console.log(`🔌 New client connected: ${socket.id}`);

    socket.on('join_room', async (data) => {
      try {
        const { roomId } = joinRoomSchema.parse(data);
        socket.join(roomId);

        if (!gameRooms.has(roomId)) {
          gameRooms.set(roomId, {
            players: [],
            targets: [],
            timer: 60,
            score: 0,
          });
        }

        const room = gameRooms.get(roomId)!;
        room.players.push({ id: socket.id, score: 0 });

        io.to(roomId).emit('room_state', room);
      } catch (error) {
        socket.emit('error', { message: 'Invalid room data' });
      }
    });

    socket.on('start_game', (roomId: string) => {
      const room = gameRooms.get(roomId);
      if (room) {
        startGameLoop(roomId, io);
      }
    });

    socket.on('score_update', (data) => {
      try {
        const { targetId, timestamp } = scoreUpdateSchema.parse(data);
        const roomId = Array.from(socket.rooms).find((r) => r !== socket.id);

        if (roomId) {
          const room = gameRooms.get(roomId);
          const player = room?.players.find((p) => p.id === socket.id);

          if (room && player) {
            const score = calculateScore(timestamp);
            player.score += score;
            io.to(roomId).emit('score_update', { playerId: socket.id, score: player.score });
          }
        }
      } catch (error) {
        socket.emit('error', { message: 'Invalid score data' });
      }
    });

    socket.on('disconnect', () => {
      console.log(`👋 Client disconnected: ${socket.id}`);
      // Handle player leaving rooms
    });
  });
}

function startGameLoop(roomId: string, io: Server) {
  const room = gameRooms.get(roomId);
  if (!room) return;

  const interval = setInterval(() => {
    room.timer--;

    if (room.timer % 2 === 0) {
      room.targets.push({
        id: Math.random().toString(36).substring(2, 9),
        x: Math.random() * 100,
        y: Math.random() * 100,
      });
    }

    io.to(roomId).emit('room_state', room);

    if (room.timer <= 0) {
      clearInterval(interval);
      io.to(roomId).emit('game_over');
    }
  }, 1000);
}
