import { Router } from 'express';
import { z } from 'zod';
import prisma from '../prisma';

const router = Router();

const leaderboardQuerySchema = z.object({
  range: z.enum(['day', 'week', 'all']).default('all'),
  limit: z.coerce.number().min(1).max(100).default(100),
});

router.get('/', async (req, res) => {
  try {
    const { range, limit } = leaderboardQuerySchema.parse(req.query);

    let gte: Date | undefined;
    const now = new Date();

    if (range === 'day') {
      gte = new Date(now.setDate(now.getDate() - 1));
    } else if (range === 'week') {
      gte = new Date(now.setDate(now.getDate() - 7));
    }

    const scores = await prisma.score.findMany({
      where: {
        createdAt: {
          gte,
        },
      },
      orderBy: {
        score: 'desc',
      },
      take: limit,
      include: {
        user: {
          select: {
            walletAddress: true,
          },
        },
      },
    });

    res.json(scores);
  } catch (error) {
    res.status(400).json({ error: 'Invalid query parameters' });
  }
});

export default router;
