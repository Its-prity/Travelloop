import { redis } from './client';

export class RateLimitError extends Error {
  constructor(message = 'Too many requests') {
    super(message);
    this.name = 'RateLimitError';
  }
}

export async function rateLimit(userId: string, route: string): Promise<void> {
  const key = `rl:${userId}:${route}`;
  const limit = 100;
  const windowSeconds = 60;

  const currentCount = await redis.incr(key);
  
  if (currentCount === 1) {
    await redis.expire(key, windowSeconds);
  }

  if (currentCount > limit) {
    throw new RateLimitError();
  }
}
