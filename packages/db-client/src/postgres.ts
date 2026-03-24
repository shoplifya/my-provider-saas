/**
 * PostgreSQL client using Knex query builder.
 * Supports multi-tenant data isolation through schema-based separation.
 */

import knex, { Knex } from 'knex';
import { loadDatabaseConfig } from '@provider/config';
import { createLogger } from '@provider/logger';

const logger = createLogger('db-client:postgres');

export type PostgresClient = Knex;

/**
 * Creates a PostgreSQL client with connection pooling.
 * Each tenant can optionally use a separate schema for data isolation.
 *
 * @param schema - Optional schema name for tenant isolation
 * @returns Knex instance configured for PostgreSQL
 *
 * @example
 * ```typescript
 * // Shared schema
 * const db = createPostgresClient();
 *
 * // Tenant-specific schema
 * const tenantDb = createPostgresClient('tenant_abc123');
 * ```
 */
export function createPostgresClient(schema?: string): PostgresClient {
  const config = loadDatabaseConfig();

  const client = knex({
    client: 'pg',
    connection: {
      host: config.postgres.host,
      port: config.postgres.port,
      database: config.postgres.database,
      user: config.postgres.username,
      password: config.postgres.password,
      ssl: config.postgres.ssl ? { rejectUnauthorized: false } : false,
    },
    pool: {
      min: 2,
      max: config.postgres.poolSize,
      acquireTimeoutMillis: 30000,
      idleTimeoutMillis: 30000,
    },
    searchPath: schema ? [schema, 'public'] : ['public'],
    migrations: {
      tableName: 'knex_migrations',
      directory: './migrations',
    },
  });

  // Test connection
  client.raw('SELECT 1')
    .then(() => {
      logger.info('PostgreSQL connected', { schema: schema || 'public' });
    })
    .catch((err: Error) => {
      logger.error('PostgreSQL connection failed', { error: err.message });
    });

  return client;
}

/**
 * Creates a tenant-specific schema in PostgreSQL.
 * Used for schema-based multi-tenant data isolation.
 */
export async function createTenantSchema(client: PostgresClient, tenantSlug: string): Promise<void> {
  const schemaName = `tenant_${tenantSlug.replace(/-/g, '_')}`;
  await client.raw(`CREATE SCHEMA IF NOT EXISTS "${schemaName}"`);
  logger.info('Tenant schema created', { schema: schemaName });
}

/**
 * Drops a tenant schema (use with caution).
 */
export async function dropTenantSchema(client: PostgresClient, tenantSlug: string): Promise<void> {
  const schemaName = `tenant_${tenantSlug.replace(/-/g, '_')}`;
  await client.raw(`DROP SCHEMA IF EXISTS "${schemaName}" CASCADE`);
  logger.warn('Tenant schema dropped', { schema: schemaName });
}
