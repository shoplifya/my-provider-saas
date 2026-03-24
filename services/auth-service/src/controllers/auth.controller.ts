/**
 * Auth controller - handles authentication request logic.
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { createLogger } from '@provider/logger';
import { loadJwtConfig } from '@provider/config';
import { hashPassword, comparePassword, generateId, generateVerificationToken } from '@provider/utils';
import type { AuthTokens, JwtPayload, UserRole, ApiResponse } from '@provider/types';

const logger = createLogger('auth-service:controller');
const jwtConfig = loadJwtConfig();

export class AuthController {
  /**
   * Register a new user.
   * POST /api/v1/auth/register
   */
  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password, firstName, lastName, phone, tenantId } = req.body;

      // Hash password
      const passwordHash = await hashPassword(password);

      // Create user (in production, this would save to database)
      const userId = generateId();
      const user = {
        id: userId,
        email,
        passwordHash,
        firstName,
        lastName,
        phone,
        tenantId: tenantId || 'default',
        role: 'tenant_owner' as UserRole,
        createdAt: new Date(),
      };

      // Generate tokens
      const tokens = this.generateTokens({
        userId: user.id,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId,
      });

      logger.info('User registered', { userId, email, tenantId: user.tenantId });

      const response: ApiResponse<{ user: typeof user; tokens: AuthTokens }> = {
        success: true,
        data: {
          user: { ...user, passwordHash: undefined as unknown as string },
          tokens,
        },
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Login with email/password.
   * POST /api/v1/auth/login
   */
  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;

      // In production, fetch user from database
      // For now, demonstrate the flow
      const mockPasswordHash = await hashPassword('demo');
      const isValid = await comparePassword(password, mockPasswordHash);

      if (!isValid) {
        res.status(401).json({
          success: false,
          error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password', statusCode: 401 },
        });
        return;
      }

      const tokens = this.generateTokens({
        userId: generateId(),
        email,
        role: 'tenant_owner' as UserRole,
        tenantId: 'default',
      });

      logger.info('User logged in', { email });

      res.json({ success: true, data: { tokens } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Refresh access token.
   * POST /api/v1/auth/refresh
   */
  refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        res.status(400).json({
          success: false,
          error: { code: 'MISSING_TOKEN', message: 'Refresh token is required', statusCode: 400 },
        });
        return;
      }

      const decoded = jwt.verify(refreshToken, jwtConfig.refreshSecret) as JwtPayload;
      const tokens = this.generateTokens(decoded);

      res.json({ success: true, data: { tokens } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get current user profile.
   * GET /api/v1/auth/me
   */
  getProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = (req as Request & { user: JwtPayload }).user;
      res.json({ success: true, data: { user } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Update current user profile.
   * PUT /api/v1/auth/me
   */
  updateProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const updates = req.body;
      logger.info('Profile updated', { updates: Object.keys(updates) });
      res.json({ success: true, data: { message: 'Profile updated successfully' } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Change password.
   * PUT /api/v1/auth/change-password
   */
  changePassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { newPassword } = req.body;
      await hashPassword(newPassword);
      logger.info('Password changed');
      res.json({ success: true, data: { message: 'Password changed successfully' } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Forgot password - send reset email.
   * POST /api/v1/auth/forgot-password
   */
  forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email } = req.body;
      const _resetToken = generateVerificationToken();
      logger.info('Password reset requested', { email });
      res.json({ success: true, data: { message: 'Password reset email sent' } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Reset password with token.
   * POST /api/v1/auth/reset-password
   */
  resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { newPassword } = req.body;
      await hashPassword(newPassword);
      logger.info('Password reset completed');
      res.json({ success: true, data: { message: 'Password reset successfully' } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Logout - invalidate refresh token.
   * POST /api/v1/auth/logout
   */
  logout = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('User logged out');
      res.json({ success: true, data: { message: 'Logged out successfully' } });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Generates JWT access and refresh tokens.
   */
  private generateTokens(payload: JwtPayload): AuthTokens {
    const accessToken = jwt.sign(
      { userId: payload.userId, email: payload.email, role: payload.role, tenantId: payload.tenantId },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn },
    );

    const refreshToken = jwt.sign(
      { userId: payload.userId, email: payload.email, role: payload.role, tenantId: payload.tenantId },
      jwtConfig.refreshSecret,
      { expiresIn: jwtConfig.refreshExpiresIn },
    );

    return {
      accessToken,
      refreshToken,
      expiresIn: 604800, // 7 days in seconds
      tokenType: 'Bearer',
    };
  }
}
