/**
 * Security utilities: input sanitization, sliding-window rate limiting,
 * and duplicate-submission protection.
 */

export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "") // Strip HTML/script tags
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "") // Strip control chars
    .replace(/\s+/g, " ")
    .trim();
}

interface RateBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateBucket>();

export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key) ?? { timestamps: [] };
  const valid = bucket.timestamps.filter((ts) => now - ts < windowMs);

  if (valid.length >= maxRequests) {
    const oldest = valid[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateBuckets.set(key, { timestamps: valid });
    return { allowed: false, retryAfterSeconds };
  }

  valid.push(now);
  rateBuckets.set(key, { timestamps: valid });
  return { allowed: true, retryAfterSeconds: 0 };
}

const recentSubmissions = new Map<string, number>();

export function isDuplicateSubmission(
  fingerprint: string,
  windowMs = 60 * 1000
): boolean {
  const now = Date.now();
  const prev = recentSubmissions.get(fingerprint);
  if (prev && now - prev < windowMs) {
    return true;
  }
  recentSubmissions.set(fingerprint, now);
  return false;
}
