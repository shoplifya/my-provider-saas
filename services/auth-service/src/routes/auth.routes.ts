/**
 * Authentication routes.
 *
 * POST /api/v1/auth/register    - Register a new user
 * POST /api/v1/auth/login       - Login with email/password
 * POST /api/v1/auth/refresh     - Refresh access token
 * POST /api/v1/auth/logout      - Invalidate refresh token
 * POST /api/v1/auth/forgot-password  - Request password reset
 * POST /api/v1/auth/reset-password   - Reset password with token
 * GET  /api/v1/auth/me          - Get current user profile
 * PUT  /api/v1/auth/me          - Update current user profile
 * PUT  /api/v1/auth/change-password  - Change password
 */

import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/authenticate';
import { validate } from '../middleware/validate';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  updateProfileSchema,
} from '../utils/validation';

const router = Router();
const authController = new AuthController();

// Public routes
router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/forgot-password', validate(forgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password', validate(resetPasswordSchema), authController.resetPassword);

// Protected routes (require authentication)
router.get('/me', authenticate, authController.getProfile);
router.put('/me', authenticate, validate(updateProfileSchema), authController.updateProfile);
router.put('/change-password', authenticate, validate(changePasswordSchema), authController.changePassword);
router.post('/logout', authenticate, authController.logout);

export { router as authRouter };
