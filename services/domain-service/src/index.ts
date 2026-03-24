/**
 * Domain Service
 *
 * Manages custom domains for tenants:
 * - Subdomain provisioning (tenant.provider.com)
 * - Custom domain mapping (shop.example.com)
 * - DNS verification
 * - SSL certificate management
 * - Cloudflare integration for DNS management
 */

import express from 'express';
import { createLogger } from '@provider/logger';
import { loadBaseConfig } from '@provider/config';
import { domainRouter } from './routes/domain.routes';

const logger = createLogger('domain-service');
const config = loadBaseConfig(Number(process.env.DOMAIN_SERVICE_PORT) || 3006);

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'domain-service' });
});

app.use('/api/v1/domains', domainRouter);

app.listen(config.port, config.host, () => {
  logger.info(`Domain Service running on ${config.host}:${config.port}`);
});

export default app;
