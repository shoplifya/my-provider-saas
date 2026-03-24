/**
 * Tenant Management Service
 *
 * Manages tenant lifecycle:
 * - Create, read, update, delete tenants
 * - Tenant settings and branding configuration
 * - Store type management with auto-generated dashboards
 * - Tenant data isolation (schema-per-tenant)
 * - Tenant statistics and usage tracking
 */

import express from 'express';
import { createLogger } from '@provider/logger';
import { loadBaseConfig } from '@provider/config';
import { tenantRouter } from './routes/tenant.routes';

const logger = createLogger('tenant-service');
const config = loadBaseConfig(Number(process.env.TENANT_SERVICE_PORT) || 3002);

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'tenant-service' });
});

app.use('/api/v1/tenants', tenantRouter);

app.listen(config.port, config.host, () => {
  logger.info(`Tenant Service running on ${config.host}:${config.port}`);
});

export default app;
