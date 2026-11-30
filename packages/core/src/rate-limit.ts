export type RateLimitDecision = Readonly<{ allowed: boolean; retryAfterSeconds: number }>;

export type RateLimiter = Readonly<{ consume: (key: string, now: number) => RateLimitDecision }>;

export type RateLimitOptions = Readonly<{ limit: number; windowMs: number; maxKeys?: number }>;

export const createRateLimiter = ({
  limit,
  windowMs,
  maxKeys = 5000,
}: RateLimitOptions): RateLimiter => {
  const hits = new Map<string, number[]>();

  const evict = (now: number): void => {
    for (const [key, times] of hits) {
      if ((times.at(-1) ?? 0) <= now - windowMs) hits.delete(key);
    }
    while (hits.size >= maxKeys) {
      const oldest = hits.keys().next().value;
      if (oldest === undefined) break;
      hits.delete(oldest);
    }
  };

  return {
    consume: (key, now) => {
      const recent = (hits.get(key) ?? []).filter((time) => time > now - windowMs);
      if (recent.length >= limit) {
        const retryAfterMs = (recent[0] ?? now) + windowMs - now;
        return { allowed: false, retryAfterSeconds: Math.ceil(retryAfterMs / 1000) };
      }
      if (!hits.has(key) && hits.size >= maxKeys) evict(now);
      hits.set(key, [...recent, now]);
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
};
