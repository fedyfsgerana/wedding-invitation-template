type Bucket = {
    count: number;
    resetAt: number;
};

type RateLimitResult = {
    allowed: boolean;
    retryAfterSeconds: number;
};

const buckets = new Map<string, Bucket>();
const maxBuckets = 5000;

export const rateLimits = {
    login: { limit: 5, windowMs: 15 * 60 * 1000 },
    wish: { limit: 5, windowMs: 10 * 60 * 1000 },
} as const;

function removeExpired(now: number) {
    if (buckets.size < maxBuckets) return;
    for (const [key, bucket] of buckets) {
        if (bucket.resetAt <= now) buckets.delete(key);
    }
}

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
    const now = Date.now();
    removeExpired(now);
    const bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, retryAfterSeconds: 0 };
    }
    if (bucket.count >= limit) {
        return { allowed: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
    }
    bucket.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIp(headers: Headers) {
    const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    return headers.get("cf-connecting-ip") || forwarded || headers.get("x-real-ip") || "unknown";
}
