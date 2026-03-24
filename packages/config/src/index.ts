/**
 * @provider/config
 * Centralized configuration management with validation.
 *
 * Each microservice imports and extends the base configuration
 * with service-specific settings.
 */

import dotenv from 'dotenv';
import Joi from 'joi';

// Load .env file
dotenv.config();

/** Base configuration shared by all services */
export interface BaseConfig {
  nodeEnv: string;
  port: number;
  host: string;
  logLevel: string;
}

/** Database configuration */
export interface DatabaseConfig {
  postgres: {
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
    ssl: boolean;
    poolSize: number;
  };
  mongo: {
    uri: string;
  };
  redis: {
    host: string;
    port: number;
    password: string;
  };
}

/** JWT configuration */
export interface JwtConfig {
  secret: string;
  expiresIn: string;
  refreshSecret: string;
  refreshExpiresIn: string;
}

/** Service URLs for inter-service communication */
export interface ServiceUrls {
  apiGateway: string;
  authService: string;
  tenantService: string;
  paymentService: string;
  subscriptionService: string;
  analyticsService: string;
  domainService: string;
  storeCatalogService: string;
  aiService: string;
  notificationAdsService: string;
}

/** RabbitMQ / Event Bus configuration */
export interface EventBusConfig {
  url: string;
  username: string;
  password: string;
}

/** Full application configuration */
export interface AppConfig {
  base: BaseConfig;
  database: DatabaseConfig;
  jwt: JwtConfig;
  services: ServiceUrls;
  eventBus: EventBusConfig;
}

/**
 * Retrieves and validates an environment variable.
 * @param key - The environment variable key
 * @param defaultValue - Optional default value
 * @returns The environment variable value
 */
export function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

/**
 * Retrieves an environment variable as a number.
 */
export function getEnvNumber(key: string, defaultValue?: number): number {
  const value = process.env[key];
  if (value !== undefined) {
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) {
      throw new Error(`Environment variable ${key} must be a valid number`);
    }
    return parsed;
  }
  if (defaultValue !== undefined) {
    return defaultValue;
  }
  throw new Error(`Missing required environment variable: ${key}`);
}

/**
 * Retrieves an environment variable as a boolean.
 */
export function getEnvBoolean(key: string, defaultValue?: boolean): boolean {
  const value = process.env[key];
  if (value !== undefined) {
    return value === 'true' || value === '1';
  }
  if (defaultValue !== undefined) {
    return defaultValue;
  }
  throw new Error(`Missing required environment variable: ${key}`);
}

/** Joi schema for base configuration validation */
const baseConfigSchema = Joi.object({
  nodeEnv: Joi.string().valid('development', 'production', 'test').default('development'),
  port: Joi.number().port().default(3000),
  host: Joi.string().default('0.0.0.0'),
  logLevel: Joi.string().valid('error', 'warn', 'info', 'http', 'debug').default('info'),
});

/**
 * Loads and validates the base configuration.
 */
export function loadBaseConfig(port?: number): BaseConfig {
  const config = {
    nodeEnv: getEnv('NODE_ENV', 'development'),
    port: port || getEnvNumber('PORT', 3000),
    host: getEnv('HOST', '0.0.0.0'),
    logLevel: getEnv('LOG_LEVEL', 'info'),
  };

  const { error, value } = baseConfigSchema.validate(config);
  if (error) {
    throw new Error(`Configuration validation error: ${error.message}`);
  }
  return value as BaseConfig;
}

/**
 * Loads the database configuration.
 */
export function loadDatabaseConfig(): DatabaseConfig {
  return {
    postgres: {
      host: getEnv('POSTGRES_HOST', 'localhost'),
      port: getEnvNumber('POSTGRES_PORT', 5432),
      database: getEnv('POSTGRES_DB', 'provider_saas'),
      username: getEnv('POSTGRES_USER', 'provider_user'),
      password: getEnv('POSTGRES_PASSWORD', ''),
      ssl: getEnvBoolean('POSTGRES_SSL', false),
      poolSize: getEnvNumber('POSTGRES_POOL_SIZE', 10),
    },
    mongo: {
      uri: getEnv('MONGO_URI', 'mongodb://localhost:27017/provider_catalog'),
    },
    redis: {
      host: getEnv('REDIS_HOST', 'localhost'),
      port: getEnvNumber('REDIS_PORT', 6379),
      password: getEnv('REDIS_PASSWORD', ''),
    },
  };
}

/**
 * Loads the JWT configuration.
 */
export function loadJwtConfig(): JwtConfig {
  return {
    secret: getEnv('JWT_SECRET', 'dev-secret-change-in-production'),
    expiresIn: getEnv('JWT_EXPIRES_IN', '7d'),
    refreshSecret: getEnv('JWT_REFRESH_SECRET', 'dev-refresh-secret-change-in-production'),
    refreshExpiresIn: getEnv('JWT_REFRESH_EXPIRES_IN', '30d'),
  };
}

/**
 * Loads service URLs for inter-service communication.
 */
export function loadServiceUrls(): ServiceUrls {
  return {
    apiGateway: getEnv('API_GATEWAY_URL', 'http://localhost:3000'),
    authService: getEnv('AUTH_SERVICE_URL', 'http://localhost:3001'),
    tenantService: getEnv('TENANT_SERVICE_URL', 'http://localhost:3002'),
    paymentService: getEnv('PAYMENT_SERVICE_URL', 'http://localhost:3003'),
    subscriptionService: getEnv('SUBSCRIPTION_SERVICE_URL', 'http://localhost:3004'),
    analyticsService: getEnv('ANALYTICS_SERVICE_URL', 'http://localhost:3005'),
    domainService: getEnv('DOMAIN_SERVICE_URL', 'http://localhost:3006'),
    storeCatalogService: getEnv('STORE_CATALOG_URL', 'http://localhost:8001'),
    aiService: getEnv('AI_SERVICE_URL', 'http://localhost:8002'),
    notificationAdsService: getEnv('NOTIFICATION_ADS_URL', 'http://localhost:8003'),
  };
}

/**
 * Loads the event bus configuration.
 */
export function loadEventBusConfig(): EventBusConfig {
  return {
    url: getEnv('RABBITMQ_URL', 'amqp://localhost:5672'),
    username: getEnv('RABBITMQ_USER', 'guest'),
    password: getEnv('RABBITMQ_PASSWORD', 'guest'),
  };
}

export default {
  getEnv,
  getEnvNumber,
  getEnvBoolean,
  loadBaseConfig,
  loadDatabaseConfig,
  loadJwtConfig,
  loadServiceUrls,
  loadEventBusConfig,
};
