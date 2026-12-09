import type { NextFunction, Request, RequestHandler, Response } from 'express';
import rateLimit from 'express-rate-limit';
import type { Ratelimit } from '@upstash/ratelimit';
import {
  upstashAiLimiter,
  upstashApiLimiter,
  upstashAuthLimiter,
} from '../lib/redis';

function createHybridRateLimiter(
  upstashLimiter: Ratelimit | null,
  fallbackOptions: { windowMs: number; max: number; message: string }
): RequestHandler {
  const fallback = rateLimit({
    windowMs: fallbackOptions.windowMs,
    max: fallbackOptions.max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: { code: 'RATE_LIMITED', message: fallbackOptions.message },
    },
  });

  if (!upstashLimiter) {
    return fallback;
  }

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as Request & { userId?: string }).userId;
      const identifier = userId || req.ip || 'anonymous';
      const { success, limit, remaining, reset, pending } = await upstashLimiter.limit(identifier);
      void pending.catch(() => {});

      res.setHeader('X-RateLimit-Limit', String(limit));
      res.setHeader('X-RateLimit-Remaining', String(remaining));
      res.setHeader('X-RateLimit-Reset', String(reset));

      if (!success) {
        return res.status(429).json({
          success: false,
          error: { code: 'RATE_LIMITED', message: fallbackOptions.message },
        });
      }

      return next();
    } catch {
      return fallback(req, res, next);
    }
  };
}

export const rateLimiter = createHybridRateLimiter(upstashApiLimiter, {
  windowMs: 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.',
});

export const authRateLimiter = createHybridRateLimiter(upstashAuthLimiter, {
  windowMs: 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Try again in a minute.',
});

export const aiRateLimiter = createHybridRateLimiter(upstashAiLimiter, {
  windowMs: 60 * 1000,
  max: 20,
  message: 'Too many AI requests. Slow down!',
});
