import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  DISCORD_TOKEN: z.string().min(1, 'Discord token is required'),
  AI_API_KEY: z.string().min(1, 'AI API key is required'),
  DB_URL: z.string().url('Valid database URL is required'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export const env = envSchema.parse(process.env);

export type Environment = z.infer<typeof envSchema>;
