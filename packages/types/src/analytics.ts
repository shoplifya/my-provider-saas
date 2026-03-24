/**
 * Analytics and tracking type definitions.
 */

import { BaseEntity } from './common';

/** Analytics event types */
export enum AnalyticsEventType {
  PAGE_VIEW = 'page_view',
  PRODUCT_VIEW = 'product_view',
  ADD_TO_CART = 'add_to_cart',
  REMOVE_FROM_CART = 'remove_from_cart',
  CHECKOUT_START = 'checkout_start',
  PURCHASE = 'purchase',
  SEARCH = 'search',
  SIGN_UP = 'sign_up',
  LOGIN = 'login',
  CUSTOM = 'custom',
}

/** Tracking pixel type */
export enum PixelType {
  FACEBOOK = 'facebook',
  GOOGLE_ANALYTICS = 'google_analytics',
  GOOGLE_ADS = 'google_ads',
  TIKTOK = 'tiktok',
  SNAPCHAT = 'snapchat',
  CUSTOM = 'custom',
}

/** Analytics event */
export interface AnalyticsEvent extends BaseEntity {
  tenantId: string;
  sessionId: string;
  userId?: string;
  eventType: AnalyticsEventType;
  eventName: string;
  properties: Record<string, unknown>;
  deviceInfo: DeviceInfo;
  location?: GeoLocation;
  referrer?: string;
  url: string;
}

/** Device information */
export interface DeviceInfo {
  userAgent: string;
  browser: string;
  os: string;
  device: 'desktop' | 'mobile' | 'tablet';
  screenResolution?: string;
  language: string;
}

/** Geo location */
export interface GeoLocation {
  country: string;
  region: string;
  city: string;
  latitude?: number;
  longitude?: number;
}

/** Pixel configuration per tenant */
export interface PixelConfig extends BaseEntity {
  tenantId: string;
  pixelType: PixelType;
  pixelId: string;
  isActive: boolean;
  events: AnalyticsEventType[];
  settings: Record<string, unknown>;
}

/** Dashboard analytics summary */
export interface AnalyticsSummary {
  tenantId: string;
  period: AnalyticsPeriod;
  overview: AnalyticsOverview;
  topProducts: TopProduct[];
  salesByDay: DailySales[];
  trafficSources: TrafficSource[];
  conversionRate: number;
}

/** Analytics period */
export interface AnalyticsPeriod {
  start: Date;
  end: Date;
  granularity: 'hour' | 'day' | 'week' | 'month';
}

/** Analytics overview */
export interface AnalyticsOverview {
  totalVisitors: number;
  uniqueVisitors: number;
  pageViews: number;
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  bounceRate: number;
}

/** Top product */
export interface TopProduct {
  productId: string;
  name: string;
  views: number;
  orders: number;
  revenue: number;
}

/** Daily sales */
export interface DailySales {
  date: string;
  orders: number;
  revenue: number;
}

/** Traffic source */
export interface TrafficSource {
  source: string;
  visitors: number;
  percentage: number;
}

/** Create pixel config request */
export interface CreatePixelConfigRequest {
  pixelType: PixelType;
  pixelId: string;
  events: AnalyticsEventType[];
  settings?: Record<string, unknown>;
}
