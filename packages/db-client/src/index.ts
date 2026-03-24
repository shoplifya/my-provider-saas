/**
 * @provider/db-client
 * Database client utilities providing connections to PostgreSQL, MongoDB, and Redis.
 *
 * Usage:
 *   import { createPostgresClient, createRedisClient, createMongoConnection } from '@provider/db-client';
 *
 *   const pg = createPostgresClient();
 *   const redis = createRedisClient();
 *   await createMongoConnection();
 */

export { createPostgresClient, type PostgresClient } from './postgres';
export { createRedisClient, type RedisClient } from './redis';
export { createMongoConnection, closeMongoConnection } from './mongo';
export { TenantContext, withTenant } from './tenant-context';
