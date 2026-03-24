/**
 * Error handler for Auth Service.
 */

import { Request, Response, NextFunction } from 'express';
import { createLogger } from '@provider/logger';

const logger = createLogger('auth-service:error');

interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';

  logger.error('Error', { error: err.message, code, stack: err.stack });

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: statusCode === 500 ? 'Internal server error' : err.message,
      statusCode,
    },
  });
}
