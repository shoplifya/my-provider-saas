/**
 * Rate limiting middleware.
 * Prevents abuse by limiting the number of requests per IP/tenant.
 */

import rateLimit from 'express-rate-limit';

/**
 * General API rate limiter.
 * Limits each IP to 100 requests per 15-minute window.
 */
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests, please try again later.',
      statusCode: 429,
    },
  },
  keyGenerator: (req) => {
    // Use tenant ID + IP for tenant-specific rate limiting
    const tenantId = req.headers['x-tenant-id'] as string;
    return tenantId ? `${tenantId}:${req.ip}` : req.ip || 'unknown';
  },
});

/**
 * Strict rate limiter for authentication endpoints.
 */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'AUTH_RATE_LIMIT_EXCEEDED',
      message: 'Too many authentication attempts, please try again later.',
      statusCode: 429,
    },
  },
});
