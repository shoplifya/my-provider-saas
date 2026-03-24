/**
 * Request validation middleware using Joi schemas.
 */

import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

/**
 * Creates a validation middleware for the request body.
 *
 * @param schema - Joi validation schema
 * @returns Express middleware function
 *
 * @example
 * ```typescript
 * const schema = Joi.object({ email: Joi.string().email().required() });
 * router.post('/register', validate(schema), handler);
 * ```
 */
export function validate(schema: Joi.ObjectSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const details = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Request validation failed',
          statusCode: 400,
          details: { fields: details },
        },
      });
      return;
    }

    req.body = value;
    next();
  };
}
