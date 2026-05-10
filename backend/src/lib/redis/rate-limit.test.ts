import { describe, it, expect, beforeEach, vi } from 'vitest';
import { rateLimit, RateLimitError } from './rate-limit';
import { redis } from './client';

vi.mock('./client', () => ({
  redis: {
    incr: vi.fn(),
    expire: vi.fn(),
  },
}));

describe('rateLimit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('allows requests under the limit', async () => {
    vi.mocked(redis.incr).mockResolvedValue(1);
    await expect(rateLimit('user_1', '/api/test')).resolves.toBeUndefined();
    expect(redis.expire).toHaveBeenCalledWith('rl:user_1:/api/test', 60);
  });

  it('does not call expire on subsequent requests', async () => {
    vi.mocked(redis.incr).mockResolvedValue(50);
    await expect(rateLimit('user_1', '/api/test')).resolves.toBeUndefined();
    expect(redis.expire).not.toHaveBeenCalled();
  });

  it('throws RateLimitError on the 101st request', async () => {
    vi.mocked(redis.incr).mockResolvedValue(101);
    await expect(rateLimit('user_1', '/api/test')).rejects.toThrow(RateLimitError);
  });
});
