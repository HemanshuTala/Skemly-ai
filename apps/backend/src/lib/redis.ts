import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

const restUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
const restToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

export const isUpstashConfigured = Boolean(
  restUrl && restToken && /^https?:\/\//i.test(restUrl)
);

/**
 * Shared Upstash HTTP Redis client configured from UPSTASH_REDIS_REST_URL
 * and UPSTASH_REDIS_REST_TOKEN (Database: "skemly").
 * Returns null until REST credentials are configured so local dev starts cleanly.
 */
export const redis = isUpstashConfigured ? Redis.fromEnv() : null;

export function getUpstashRedis(): Redis {
  if (!redis) {
    throw new Error(
      'Upstash Redis is not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in .env.'
    );
  }
  return redis;
}

const apiCache = new Map();
const authCache = new Map();
const aiCache = new Map();

export const upstashApiLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(100, '1 m'),
      prefix: 'skemly:rl:api',
      ephemeralCache: apiCache,
      timeout: 1000,
      analytics: true,
    })
  : null;

export const upstashAuthLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, '1 m'),
      prefix: 'skemly:rl:auth',
      ephemeralCache: authCache,
      timeout: 1000,
      analytics: true,
    })
  : null;

export const upstashAiLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(20, '1 m'),
      prefix: 'skemly:rl:ai',
      ephemeralCache: aiCache,
      timeout: 1000,
      analytics: true,
    })
  : null;
