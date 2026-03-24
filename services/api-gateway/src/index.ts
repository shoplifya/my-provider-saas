/**
 * API Gateway Service
 *
 * Central entry point for all client requests. Handles:
 * - Request routing to appropriate microservices
 * - Authentication verification
 * - Rate limiting
 * - Tenant resolution from subdomain/header
 * - Request/response logging
 * - CORS configuration
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { createLogger } from '@provider/logger';
import { loadBaseConfig, loadServiceUrls } from '@provider/config';
import { requestLogger } from './middleware/request-logger';
import { errorHandler } from './middleware/error-handler';
import { tenantResolver } from './middleware/tenant-resolver';
import { rateLimiter } from './middleware/rate-limiter';
import { setupProxyRoutes } from './routes/proxy';
import { healthRouter } from './routes/health';

const logger = createLogger('api-gateway');
const config = loadBaseConfig(Number(process.env.API_GATEWAY_PORT) || 3000);

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:5173'],
  credentials: true,
}));
app.use(compression());

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Custom middleware
app.use(requestLogger);
app.use(rateLimiter);

// Health check (no auth required)
app.use('/health', healthRouter);

// Tenant resolution for API routes
app.use('/api', tenantResolver);

// Proxy routes to microservices
const serviceUrls = loadServiceUrls();
setupProxyRoutes(app, serviceUrls);

// Global error handler
app.use(errorHandler);

app.listen(config.port, config.host, () => {
  logger.info(`API Gateway running on ${config.host}:${config.port}`, {
    env: config.nodeEnv,
  });
});

export default app;
