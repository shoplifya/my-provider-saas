/**
 * Analytics Service
 *
 * Handles event tracking and analytics:
 * - Event collection (page views, conversions, etc.)
 * - Pixel management (Facebook, Google Analytics, TikTok)
 * - Analytics dashboard data aggregation
 * - Real-time metrics tracking
 * - Report generation
 */

import express from 'express';
import { createLogger } from '@provider/logger';
import { loadBaseConfig } from '@provider/config';
import { analyticsRouter } from './routes/analytics.routes';

const logger = createLogger('analytics-service');
const config = loadBaseConfig(Number(process.env.ANALYTICS_SERVICE_PORT) || 3005);

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'analytics-service' });
});

app.use('/api/v1/analytics', analyticsRouter);

app.listen(config.port, config.host, () => {
  logger.info(`Analytics Service running on ${config.host}:${config.port}`);
});

export default app;
