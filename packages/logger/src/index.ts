/**
 * @provider/logger
 * Structured logging utility for all microservices.
 *
 * Usage:
 *   import { createLogger } from '@provider/logger';
 *   const logger = createLogger('auth-service');
 *   logger.info('User logged in', { userId: '123', tenantId: 'abc' });
 */

import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

export interface LoggerOptions {
  service: string;
  level?: string;
  enableConsole?: boolean;
  enableFile?: boolean;
  logDir?: string;
}

const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const LOG_COLORS = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'magenta',
  debug: 'blue',
};

winston.addColors(LOG_COLORS);

/**
 * Creates a structured logger instance for a microservice.
 *
 * @param service - The name of the microservice
 * @param options - Optional logger configuration
 * @returns A configured Winston logger instance
 *
 * @example
 * ```typescript
 * const logger = createLogger('api-gateway');
 * logger.info('Request received', { method: 'GET', path: '/api/v1/tenants' });
 * logger.error('Database connection failed', { error: err.message });
 * ```
 */
export function createLogger(service: string, options?: Partial<LoggerOptions>): winston.Logger {
  const {
    level = process.env.LOG_LEVEL || 'info',
    enableConsole = true,
    enableFile = process.env.NODE_ENV === 'production',
    logDir = 'logs',
  } = options || {};

  const transports: winston.transport[] = [];

  // Console transport with colorized output
  if (enableConsole) {
    transports.push(
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize({ all: true }),
          winston.format.printf(({ timestamp, level: lvl, message, service: svc, ...meta }) => {
            const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
            return `${timestamp} [${svc}] ${lvl}: ${message}${metaStr}`;
          }),
        ),
      }),
    );
  }

  // File transport with daily rotation for production
  if (enableFile) {
    transports.push(
      new DailyRotateFile({
        filename: `${logDir}/${service}-%DATE%.log`,
        datePattern: 'YYYY-MM-DD',
        maxSize: '20m',
        maxFiles: '14d',
        format: winston.format.combine(winston.format.uncolorize(), winston.format.json()),
      }),
    );

    // Separate error log file
    transports.push(
      new DailyRotateFile({
        filename: `${logDir}/${service}-error-%DATE%.log`,
        datePattern: 'YYYY-MM-DD',
        maxSize: '20m',
        maxFiles: '30d',
        level: 'error',
        format: winston.format.combine(winston.format.uncolorize(), winston.format.json()),
      }),
    );
  }

  return winston.createLogger({
    level,
    levels: LOG_LEVELS,
    defaultMeta: { service },
    format: winston.format.combine(
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
      winston.format.errors({ stack: true }),
    ),
    transports,
  });
}

/**
 * Creates a child logger with additional default metadata.
 * Useful for adding request-specific context (e.g., tenantId, requestId).
 */
export function createChildLogger(
  parent: winston.Logger,
  metadata: Record<string, unknown>,
): winston.Logger {
  return parent.child(metadata);
}

export type Logger = winston.Logger;
export default createLogger;
