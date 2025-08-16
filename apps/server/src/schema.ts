import { z } from 'zod';

export const ScoreSchema = z.object({
  score: z.number().int().positive(),
  userId: z.string().cuid(),
  roomId: z.string().cuid(),
});

export const RoomSchema = z.object({
  name: z.string().min(3).max(50),
  isPrivate: z.boolean(),
  code: z.string().optional(),
});

export const UserSchema = z.object({
  walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
});
