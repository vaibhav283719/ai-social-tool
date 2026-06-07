type RateState = {
  used: number;
  resetAt: number;
};

const inMemoryRateStore = new Map<string, RateState>();

export function enforceRateLimit(key: string, limit: number, windowMs = 60_000): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const current = inMemoryRateStore.get(key);

  if (!current || current.resetAt <= now) {
    inMemoryRateStore.set(key, { used: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (current.used >= limit) {
    return { allowed: false, remaining: 0 };
  }

  current.used += 1;
  return { allowed: true, remaining: Math.max(0, limit - current.used) };
}
