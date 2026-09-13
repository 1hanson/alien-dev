/**
 * Simple server-side rate limiter to protect the contact form.
 * Uses an in-memory sliding window per identifier (email or IP).
 * Note: on serverless (Vercel) the memory is per-instance — the
 * database duplicate-check in /api/contact is the durable backstop.
 */

interface Bucket {
  timestamps: number[];
}

const store = new Map<string, Bucket>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 2;

function prune(bucket: Bucket, now: number) {
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < WINDOW_MS);
}

export function isRateLimited(identifier: string): boolean {
  const now = Date.now();
  const bucket = store.get(identifier) ?? { timestamps: [] };

  prune(bucket, now);

  if (bucket.timestamps.length >= MAX_REQUESTS) {
    store.set(identifier, bucket);
    return true;
  }

  bucket.timestamps.push(now);
  store.set(identifier, bucket);
  return false;
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}