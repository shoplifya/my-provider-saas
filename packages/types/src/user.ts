/**
 * User-related type definitions.
 */

import { SoftDeletableEntity } from './common';

/** User roles within a tenant */
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  TENANT_OWNER = 'tenant_owner',
  TENANT_ADMIN = 'tenant_admin',
  TENANT_MANAGER = 'tenant_manager',
  TENANT_STAFF = 'tenant_staff',
  CUSTOMER = 'customer',
}

/** User status */
export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING_VERIFICATION = 'pending_verification',
}

/** Authentication provider */
export enum AuthProvider {
  LOCAL = 'local',
  GOOGLE = 'google',
  FACEBOOK = 'facebook',
  APPLE = 'apple',
}

/** User entity */
export interface User extends SoftDeletableEntity {
  email: string;
  passwordHash?: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  tenantId: string;
  authProvider: AuthProvider;
  authProviderId?: string;
  emailVerified: boolean;
  lastLoginAt?: Date;
  preferences: UserPreferences;
}

/** User preferences */
export interface UserPreferences {
  language: string;
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
}

/** Login request */
export interface LoginRequest {
  email: string;
  password: string;
  tenantSlug?: string;
}

/** Register request */
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  tenantId?: string;
}

/** Auth tokens response */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}

/** JWT payload */
export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  tenantId: string;
  iat?: number;
  exp?: number;
}

/** Password reset request */
export interface PasswordResetRequest {
  email: string;
  tenantSlug?: string;
}

/** Password change request */
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

/** User profile update */
export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  preferences?: Partial<UserPreferences>;
}
