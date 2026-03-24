/**
 * Request logging middleware.
 * Logs incoming requests and their response times.
 */

import { Request, Response, NextFunction } from 'express';
import { createLogger } from '@provider/logger';

const logger = createLogger('api-gateway:request');

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();

  // Log when response finishes
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logData = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get('user-agent'),
      tenantId: req.headers['x-tenant-id'] as string | undefined,
    };

    if (res.statusCode >= 400) {
      logger.warn('Request completed with error', logData);
    } else {
      logger.http('Request completed', logData);
    }
  });

  next();
}
