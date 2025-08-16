import { Request, Response, NextFunction } from 'express';

const requestCounts = new Map<string, number>();
const MAX_REQUESTS_PER_MINUTE = 100;

export const rateLimit = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip;
  if (!ip) {
    return res.status(400).send('Could not identify client IP.');
  }

  const count = requestCounts.get(ip) || 0;

  if (count >= MAX_REQUESTS_PER_MINUTE) {
    return res.status(429).send('Too many requests.');
  }

  requestCounts.set(ip, count + 1);

  setTimeout(() => {
    requestCounts.delete(ip);
  }, 60 * 1000);

  next();
};
