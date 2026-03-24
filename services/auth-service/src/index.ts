/**
 * Auth Service
 *
 * Handles user authentication and authorization:
 * - User registration and login
 * - JWT token generation and validation
 * - Password reset flow
 * - OAuth provider integration (Google, Facebook, Apple)
 * - Role-based access control (RBAC)
 * - Session management
 */

import express from 'express';
import { createLogger } from '@provider/logger';
import { loadBaseConfig } from '@provider/config';
import { authRouter } from './routes/auth.routes';
import { errorHandler } from './middleware/error-handler';

const logger = createLogger('auth-service');
const config = loadBaseConfig(Number(process.env.AUTH_SERVICE_PORT) || 3001);

const app = express();

app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'auth-service' });
});

// Auth routes
app.use('/api/v1/auth', authRouter);

// Error handler
app.use(errorHandler);

app.listen(config.port, config.host, () => {
  logger.info(`Auth Service running on ${config.host}:${config.port}`);
});

export default app;
