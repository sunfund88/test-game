// Simple in-memory rate limiting for development
// For production, use Upstash Redis: https://upstash.com/docs/ratelimit/quickstart/nextjs

interface RateLimitRecord {
  count: number
  resetTime: number
}

const rateLimitMap = new Map<string, RateLimitRecord>()

export async function rateLimit(
  identifier: string,
  limit: number = 5,
  window: number = 10000 // 10 seconds in milliseconds
): Promise<{ success: boolean; resetTime?: number }> {
  const now = Date.now()
  const record = rateLimitMap.get(identifier)

  // If no record exists or window has expired, create new record
  if (!record || now > record.resetTime) {
    rateLimitMap.set(identifier, {
      count: 1,
      resetTime: now + window,
    })
    return { success: true }
  }

  // Check if limit exceeded
  if (record.count >= limit) {
    return { success: false, resetTime: record.resetTime }
  }

  // Increment count
  record.count++
  return { success: true }
}

// Clean up expired records periodically (every 5 minutes)
if (typeof window === "undefined") {
  setInterval(() => {
    const now = Date.now()
    for (const [key, record] of rateLimitMap.entries()) {
      if (now > record.resetTime) {
        rateLimitMap.delete(key)
      }
    }
  }, 5 * 60 * 1000)
}
