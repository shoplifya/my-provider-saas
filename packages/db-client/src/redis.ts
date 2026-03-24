/**
 * Redis client for caching and session management.
 */

import Redis from 'ioredis';
import { loadDatabaseConfig } from '@provider/config';
import { createLogger } from '@provider/logger';

const logger = createLogger('db-client:redis');

export type RedisClient = Redis;

/**
 * Creates a Redis client with connection configuration.
 *
 * @returns Configured Redis client
 *
 * @example
 * ```typescript
 * const redis = createRedisClient();
 * await redis.set('key', 'value', 'EX', 3600);
 * const value = await redis.get('key');
 * ```
 */
export function createRedisClient(): RedisClient {
  const config = loadDatabaseConfig();

  const client = new Redis({
    host: config.redis.host,
    port: config.redis.port,
    password: config.redis.password || undefined,
    maxRetriesPerRequest: 3,
    retryStrategy(times: number) {
      const delay = Math.min(times * 50, 2000);
      return delay;
    },
    lazyConnect: true,
  });

  client.on('connect', () => {
    logger.info('Redis connected');
  });

  client.on('error', (err: Error) => {
    logger.error('Redis connection error', { error: err.message });
  });

  return client;
}

/**
 * Cache helper - get or set with automatic expiry.
 */
export async function cacheGetOrSet<T>(
  redis: RedisClient,
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>,
): Promise<T> {
  const cached = await redis.get(key);
  if (cached) {
    return JSON.parse(cached) as T;
  }

  const data = await fetcher();
  await redis.set(key, JSON.stringify(data), 'EX', ttlSeconds);
  return data;
}

/**
 * Invalidates cache entries matching a pattern.
 */
export async function invalidateCache(redis: RedisClient, pattern: string): Promise<number> {
  const keys = await redis.keys(pattern);
  if (keys.length > 0) {
    return redis.del(...keys);
  }
  return 0;
}
