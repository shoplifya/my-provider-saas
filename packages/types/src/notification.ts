/**
 * Notification and advertising type definitions.
 */

import { BaseEntity } from './common';

/** Notification channel */
export enum NotificationChannel {
  EMAIL = 'email',
  SMS = 'sms',
  PUSH = 'push',
  IN_APP = 'in_app',
  WEBHOOK = 'webhook',
}

/** Notification status */
export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  FAILED = 'failed',
  READ = 'read',
}

/** Social media platform */
export enum SocialPlatform {
  FACEBOOK = 'facebook',
  INSTAGRAM = 'instagram',
  TWITTER = 'twitter',
  TIKTOK = 'tiktok',
  GOOGLE = 'google',
  SNAPCHAT = 'snapchat',
}

/** Ad status */
export enum AdStatus {
  DRAFT = 'draft',
  PENDING_REVIEW = 'pending_review',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
}

/** Notification entity */
export interface Notification extends BaseEntity {
  tenantId: string;
  userId?: string;
  channel: NotificationChannel;
  status: NotificationStatus;
  subject: string;
  body: string;
  data?: Record<string, unknown>;
  sentAt?: Date;
  readAt?: Date;
  retryCount: number;
}

/** Send notification request */
export interface SendNotificationRequest {
  channel: NotificationChannel;
  recipients: string[];
  subject: string;
  body: string;
  template?: string;
  data?: Record<string, unknown>;
  scheduledAt?: Date;
}

/** Notification template */
export interface NotificationTemplate extends BaseEntity {
  tenantId: string;
  name: string;
  channel: NotificationChannel;
  subject: string;
  body: string;
  variables: string[];
  isActive: boolean;
}

/** Social media ad */
export interface SocialAd extends BaseEntity {
  tenantId: string;
  platform: SocialPlatform;
  status: AdStatus;
  title: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  targetUrl: string;
  budget: AdBudget;
  targeting: AdTargeting;
  schedule: AdSchedule;
  performance?: AdPerformance;
  externalAdId?: string;
}

/** Ad budget */
export interface AdBudget {
  amount: number;
  currency: string;
  type: 'daily' | 'lifetime';
}

/** Ad targeting */
export interface AdTargeting {
  locations?: string[];
  ageRange?: { min: number; max: number };
  gender?: 'all' | 'male' | 'female';
  interests?: string[];
  languages?: string[];
  customAudiences?: string[];
}

/** Ad schedule */
export interface AdSchedule {
  startDate: Date;
  endDate?: Date;
  timezone: string;
}

/** Ad performance metrics */
export interface AdPerformance {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpc: number;
  roas: number;
}

/** Create ad request */
export interface CreateAdRequest {
  platform: SocialPlatform;
  title: string;
  description: string;
  imageUrl?: string;
  targetUrl: string;
  budget: AdBudget;
  targeting: AdTargeting;
  schedule: AdSchedule;
}
