import dotenv from 'dotenv';
import { z } from 'zod';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const envSchema = z.object({
  PORT: z.coerce.number().default(3001),
  DATABASE_URL: z.string().url(),
  MONAD_RPC_URL: z.string().url(),
  PRIVATE_KEY: z.string().min(1),
  CONTRACT_ADDRESS: z.string().min(1),
});

export const env = envSchema.parse(process.env);
