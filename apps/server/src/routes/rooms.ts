import { Router } from 'express';
import { z } from 'zod';
import prisma from '../prisma';

const router = Router();

const createRoomSchema = z.object({
  name: z.string().min(1).max(50),
  isPrivate: z.boolean().default(false),
});

router.post('/create', async (req, res) => {
  try {
    const { name, isPrivate } = createRoomSchema.parse(req.body);

    const room = await prisma.room.create({
      data: {
        name,
        isPrivate,
        code: isPrivate ? Math.random().toString(36).substring(2, 8).toUpperCase() : null,
      },
    });

    res.json(room);
  } catch (error) {
    res.status(400).json({ error: 'Invalid request body' });
  }
});

export default router;
