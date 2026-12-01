import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let ratelimit: Ratelimit | null = null

function getRatelimit() {
  if (!ratelimit) {
    const url = process.env.UPSTASH_REDIS_REST_URL
    const token = process.env.UPSTASH_REDIS_REST_TOKEN

    if (url && token) {
      const redis = new Redis({ url, token })
      ratelimit = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(10, '15 m'),
        analytics: true,
        prefix: 'scix:ratelimit',
      })
    }
  }
  return ratelimit
}

export async function rateLimit(
  identifier: string,
  limit: number = 10,
  window: string = '15 m'
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  const rl = getRatelimit()

  if (!rl) {
    return { success: true, limit, remaining: limit, reset: Date.now() + 15 * 60 * 1000 }
  }

  const { success, limit: lim, remaining, reset } = await rl.limit(identifier)
  return { success, limit: lim, remaining, reset }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')

  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  if (realIp) {
    return realIp
  }
  return 'unknown'
}