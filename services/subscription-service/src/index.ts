/**
 * Subscription Service
 *
 * Manages subscription plans and billing:
 * - Plan creation and management (Free, Starter, Pro, Enterprise)
 * - Subscription lifecycle (create, renew, cancel, pause)
 * - Add-on features management
 * - Usage tracking and enforcement
 * - Billing cycle management
 * - Trial period management
 */

import express from 'express';
import { createLogger } from '@provider/logger';
import { loadBaseConfig } from '@provider/config';
import { subscriptionRouter } from './routes/subscription.routes';

const logger = createLogger('subscription-service');
const config = loadBaseConfig(Number(process.env.SUBSCRIPTION_SERVICE_PORT) || 3004);

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'subscription-service' });
});

app.use('/api/v1/subscriptions', subscriptionRouter);

app.listen(config.port, config.host, () => {
  logger.info(`Subscription Service running on ${config.host}:${config.port}`);
});

export default app;
