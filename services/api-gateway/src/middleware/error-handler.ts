/**
 * Global error handler middleware.
 * Catches unhandled errors and returns standardized error responses.
 */

import { Request, Response, NextFunction } from 'express';
import { createLogger } from '@provider/logger';
import type { ApiResponse } from '@provider/types';

const logger = createLogger('api-gateway:error');

export interface AppError extends Error {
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

  logger.error('Unhandled error', {
    error: err.message,
    code,
    statusCode,
    stack: err.stack,
  });

  const response: ApiResponse = {
    success: false,
    error: {
      code,
      message: statusCode === 500 ? 'Internal server error' : err.message,
      statusCode,
    },
  };

  res.status(statusCode).json(response);
}
