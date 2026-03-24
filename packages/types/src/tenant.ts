/**
 * Tenant-related type definitions.
 * Tenants are the primary customers of the SaaS platform.
 */

import { BaseEntity, SoftDeletableEntity } from './common';

/** Store types supported by the platform */
export enum StoreType {
  FASHION = 'fashion',
  RESTAURANT = 'restaurant',
  HOSPITAL = 'hospital',
  SCHOOL = 'school',
  BOOKING = 'booking',
  GROCERY = 'grocery',
  ELECTRONICS = 'electronics',
  PHARMACY = 'pharmacy',
  REAL_ESTATE = 'real_estate',
  CUSTOM = 'custom',
}

/** Tenant status */
export enum TenantStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING = 'pending',
  TRIAL = 'trial',
}

/** Tenant entity */
export interface Tenant extends SoftDeletableEntity {
  name: string;
  slug: string;
  email: string;
  phone?: string;
  status: TenantStatus;
  storeType: StoreType;
  ownerId: string;
  subscriptionId?: string;
  settings: TenantSettings;
  branding: TenantBranding;
  domain?: TenantDomain;
}

/** Tenant settings */
export interface TenantSettings {
  language: string;
  timezone: string;
  currency: string;
  dateFormat: string;
  features: TenantFeatureFlags;
  notifications: NotificationPreferences;
}

/** Feature flags per tenant */
export interface TenantFeatureFlags {
  aiEnabled: boolean;
  adsEnabled: boolean;
  analyticsEnabled: boolean;
  customDomainEnabled: boolean;
  multiLanguageEnabled: boolean;
  advancedReporting: boolean;
}

/** Notification preferences */
export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  webhook: boolean;
}

/** Tenant branding configuration */
export interface TenantBranding {
  logo?: string;
  favicon?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  customCss?: string;
}

/** Tenant domain configuration */
export interface TenantDomain {
  subdomain: string;
  customDomain?: string;
  sslEnabled: boolean;
  verified: boolean;
}

/** Create tenant request */
export interface CreateTenantRequest {
  name: string;
  email: string;
  phone?: string;
  storeType: StoreType;
  subdomain: string;
}

/** Update tenant request */
export interface UpdateTenantRequest {
  name?: string;
  email?: string;
  phone?: string;
  status?: TenantStatus;
  settings?: Partial<TenantSettings>;
  branding?: Partial<TenantBranding>;
}

/** Tenant with statistics */
export interface TenantWithStats extends Tenant {
  stats: TenantStats;
}

/** Tenant statistics */
export interface TenantStats extends BaseEntity {
  tenantId: string;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  activeUsers: number;
}
