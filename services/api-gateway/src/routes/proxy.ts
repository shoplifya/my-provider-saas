/**
 * Proxy routes configuration.
 *
 * Routes incoming API requests to the appropriate microservice.
 * Uses http-proxy-middleware for transparent proxying.
 */

import { Express } from 'express';
import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import { createLogger } from '@provider/logger';
import type { ServiceUrls } from '@provider/config';

const logger = createLogger('api-gateway:proxy');

/**
 * Creates proxy options for a target service.
 */
function createProxy(target: string, pathRewrite?: Record<string, string>): Options {
  return {
    target,
    changeOrigin: true,
    pathRewrite,
    on: {
      proxyReq: (_proxyReq, req) => {
        logger.debug('Proxying request', {
          target,
          method: req.method,
          path: req.url,
        });
      },
      error: (err, _req, _res) => {
        logger.error('Proxy error', {
          target,
          error: err.message,
        });
      },
    },
  };
}

/**
 * Sets up all proxy routes to microservices.
 *
 * Route mapping:
 * - /api/v1/auth/**     -> Auth Service
 * - /api/v1/tenants/**  -> Tenant Service
 * - /api/v1/payments/** -> Payment Service
 * - /api/v1/subscriptions/** -> Subscription Service
 * - /api/v1/analytics/** -> Analytics Service
 * - /api/v1/domains/**  -> Domain Service
 * - /api/v1/stores/**   -> Store Catalog Service (Python)
 * - /api/v1/products/** -> Store Catalog Service (Python)
 * - /api/v1/ai/**       -> AI Service (Python)
 * - /api/v1/notifications/** -> Notification & Ads Service (Python)
 * - /api/v1/ads/**      -> Notification & Ads Service (Python)
 */
export function setupProxyRoutes(app: Express, services: ServiceUrls): void {
  // Auth Service
  app.use(
    '/api/v1/auth',
    createProxyMiddleware(createProxy(services.authService, {
      '^/api/v1/auth': '/api/v1/auth',
    })),
  );

  // Tenant Service
  app.use(
    '/api/v1/tenants',
    createProxyMiddleware(createProxy(services.tenantService, {
      '^/api/v1/tenants': '/api/v1/tenants',
    })),
  );

  // Payment Service
  app.use(
    '/api/v1/payments',
    createProxyMiddleware(createProxy(services.paymentService, {
      '^/api/v1/payments': '/api/v1/payments',
    })),
  );

  // Subscription Service
  app.use(
    '/api/v1/subscriptions',
    createProxyMiddleware(createProxy(services.subscriptionService, {
      '^/api/v1/subscriptions': '/api/v1/subscriptions',
    })),
  );

  // Analytics Service
  app.use(
    '/api/v1/analytics',
    createProxyMiddleware(createProxy(services.analyticsService, {
      '^/api/v1/analytics': '/api/v1/analytics',
    })),
  );

  // Domain Service
  app.use(
    '/api/v1/domains',
    createProxyMiddleware(createProxy(services.domainService, {
      '^/api/v1/domains': '/api/v1/domains',
    })),
  );

  // Store Catalog Service (Python - FastAPI)
  app.use(
    '/api/v1/stores',
    createProxyMiddleware(createProxy(services.storeCatalogService, {
      '^/api/v1/stores': '/api/v1/stores',
    })),
  );

  app.use(
    '/api/v1/products',
    createProxyMiddleware(createProxy(services.storeCatalogService, {
      '^/api/v1/products': '/api/v1/products',
    })),
  );

  app.use(
    '/api/v1/categories',
    createProxyMiddleware(createProxy(services.storeCatalogService, {
      '^/api/v1/categories': '/api/v1/categories',
    })),
  );

  app.use(
    '/api/v1/orders',
    createProxyMiddleware(createProxy(services.storeCatalogService, {
      '^/api/v1/orders': '/api/v1/orders',
    })),
  );

  // AI Service (Python - FastAPI)
  app.use(
    '/api/v1/ai',
    createProxyMiddleware(createProxy(services.aiService, {
      '^/api/v1/ai': '/api/v1/ai',
    })),
  );

  // Notification & Ads Service (Python - FastAPI)
  app.use(
    '/api/v1/notifications',
    createProxyMiddleware(createProxy(services.notificationAdsService, {
      '^/api/v1/notifications': '/api/v1/notifications',
    })),
  );

  app.use(
    '/api/v1/ads',
    createProxyMiddleware(createProxy(services.notificationAdsService, {
      '^/api/v1/ads': '/api/v1/ads',
    })),
  );

  logger.info('Proxy routes configured', {
    routes: [
      '/api/v1/auth -> Auth Service',
      '/api/v1/tenants -> Tenant Service',
      '/api/v1/payments -> Payment Service',
      '/api/v1/subscriptions -> Subscription Service',
      '/api/v1/analytics -> Analytics Service',
      '/api/v1/domains -> Domain Service',
      '/api/v1/stores -> Store Catalog Service',
      '/api/v1/products -> Store Catalog Service',
      '/api/v1/ai -> AI Service',
      '/api/v1/notifications -> Notification & Ads Service',
      '/api/v1/ads -> Notification & Ads Service',
    ],
  });
}
