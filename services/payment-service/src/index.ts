/**
 * Payment Service
 *
 * Handles all payment-related operations:
 * - Payment gateway configuration per tenant (Stripe, PayPal, Square)
 * - Payment processing and capture
 * - Refund management
 * - Webhook handling from payment providers
 * - Transaction history
 * - Payment method management
 */

import express from 'express';
import { createLogger } from '@provider/logger';
import { loadBaseConfig } from '@provider/config';
import { paymentRouter } from './routes/payment.routes';

const logger = createLogger('payment-service');
const config = loadBaseConfig(Number(process.env.PAYMENT_SERVICE_PORT) || 3003);

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'payment-service' });
});

app.use('/api/v1/payments', paymentRouter);

app.listen(config.port, config.host, () => {
  logger.info(`Payment Service running on ${config.host}:${config.port}`);
});

export default app;
