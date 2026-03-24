/**
 * JWT authentication middleware.
 * Verifies the Bearer token and attaches the user payload to the request.
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { loadJwtConfig } from '@provider/config';
import type { JwtPayload } from '@provider/types';

const jwtConfig = loadJwtConfig();

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Access token is required',
        statusCode: 401,
      },
    });
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, jwtConfig.secret) as JwtPayload;
    (req as Request & { user: JwtPayload }).user = decoded;
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({
        success: false,
        error: {
          code: 'TOKEN_EXPIRED',
          message: 'Access token has expired',
          statusCode: 401,
        },
      });
      return;
    }

    res.status(401).json({
      success: false,
      error: {
        code: 'INVALID_TOKEN',
        message: 'Invalid access token',
        statusCode: 401,
      },
    });
  }
}

/**
 * Role-based authorization middleware factory.
 * Restricts access to users with specific roles.
 *
 * @example
 * ```typescript
 * router.delete('/users/:id', authenticate, authorize('super_admin', 'tenant_owner'), handler);
 * ```
 */
export function authorize(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as Request & { user: JwtPayload }).user;

    if (!user || !roles.includes(user.role)) {
      res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to perform this action',
          statusCode: 403,
        },
      });
      return;
    }

    next();
  };
}
