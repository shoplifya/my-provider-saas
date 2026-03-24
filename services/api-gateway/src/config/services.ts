/**
 * Service registry configuration.
 * Maps API paths to their respective microservice URLs.
 */

export interface ServiceRoute {
  path: string;
  target: string;
  name: string;
  requiresAuth: boolean;
  requiresTenant: boolean;
}

/**
 * Returns the complete service route configuration.
 */
export function getServiceRoutes(): ServiceRoute[] {
  return [
    {
      path: '/api/v1/auth',
      target: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
      name: 'auth-service',
      requiresAuth: false,
      requiresTenant: false,
    },
    {
      path: '/api/v1/tenants',
      target: process.env.TENANT_SERVICE_URL || 'http://localhost:3002',
      name: 'tenant-service',
      requiresAuth: true,
      requiresTenant: false,
    },
    {
      path: '/api/v1/payments',
      target: process.env.PAYMENT_SERVICE_URL || 'http://localhost:3003',
      name: 'payment-service',
      requiresAuth: true,
      requiresTenant: true,
    },
    {
      path: '/api/v1/subscriptions',
      target: process.env.SUBSCRIPTION_SERVICE_URL || 'http://localhost:3004',
      name: 'subscription-service',
      requiresAuth: true,
      requiresTenant: true,
    },
    {
      path: '/api/v1/analytics',
      target: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3005',
      name: 'analytics-service',
      requiresAuth: true,
      requiresTenant: true,
    },
    {
      path: '/api/v1/domains',
      target: process.env.DOMAIN_SERVICE_URL || 'http://localhost:3006',
      name: 'domain-service',
      requiresAuth: true,
      requiresTenant: true,
    },
    {
      path: '/api/v1/stores',
      target: process.env.STORE_CATALOG_URL || 'http://localhost:8001',
      name: 'store-catalog-service',
      requiresAuth: true,
      requiresTenant: true,
    },
    {
      path: '/api/v1/ai',
      target: process.env.AI_SERVICE_URL || 'http://localhost:8002',
      name: 'ai-service',
      requiresAuth: true,
      requiresTenant: true,
    },
    {
      path: '/api/v1/notifications',
      target: process.env.NOTIFICATION_ADS_URL || 'http://localhost:8003',
      name: 'notification-ads-service',
      requiresAuth: true,
      requiresTenant: true,
    },
  ];
}
