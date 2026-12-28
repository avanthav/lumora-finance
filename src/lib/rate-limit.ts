interface RateLimitOptions {
  maxRequests: number;
  windowMs: number;
}

interface RateLimitWindow {
  count: number;
  resetAt: number;
}

interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/**
 * Fixed-window rate limiter that keeps its counts in memory.
 *
 * The counts reset on every serverless cold start and are not shared between
 * instances. That is fine for a demo. In production, use a shared store.
 */
export function createRateLimiter({ maxRequests, windowMs }: RateLimitOptions) {
  const windows = new Map<string, RateLimitWindow>();

  return function checkRateLimit(key: string): RateLimitResult {
    const now = Date.now();

    // Drop expired windows so the map does not grow forever.
    for (const [storedKey, { resetAt }] of windows) {
      if (resetAt <= now) windows.delete(storedKey);
    }

    const current = windows.get(key) ?? { count: 0, resetAt: now + windowMs };
    current.count += 1;
    windows.set(key, current);

    return {
      allowed: current.count <= maxRequests,
      retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
    };
  };
}
