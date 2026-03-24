/**
 * Subscription and plan-related type definitions.
 */

import { BaseEntity } from './common';

/** Subscription status */
export enum SubscriptionStatus {
  ACTIVE = 'active',
  TRIALING = 'trialing',
  PAST_DUE = 'past_due',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
  PAUSED = 'paused',
}

/** Billing cycle */
export enum BillingCycle {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
  LIFETIME = 'lifetime',
}

/** Plan entity */
export interface Plan extends BaseEntity {
  name: string;
  slug: string;
  description: string;
  features: PlanFeature[];
  pricing: PlanPricing[];
  limits: PlanLimits;
  isActive: boolean;
  sortOrder: number;
  isPopular: boolean;
}

/** Plan feature */
export interface PlanFeature {
  name: string;
  description: string;
  included: boolean;
  limit?: number;
}

/** Plan pricing per billing cycle */
export interface PlanPricing {
  billingCycle: BillingCycle;
  price: number;
  currency: string;
  trialDays?: number;
}

/** Plan resource limits */
export interface PlanLimits {
  maxProducts: number;
  maxOrders: number;
  maxStorage: number; // in MB
  maxUsers: number;
  maxCustomDomains: number;
  apiRateLimit: number; // requests per minute
}

/** Subscription entity */
export interface Subscription extends BaseEntity {
  tenantId: string;
  planId: string;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelledAt?: Date;
  trialEndsAt?: Date;
  externalId?: string; // Stripe subscription ID
  addons: SubscriptionAddon[];
}

/** Subscription add-on */
export interface SubscriptionAddon {
  id: string;
  name: string;
  description: string;
  price: number;
  billingCycle: BillingCycle;
  isActive: boolean;
}

/** Create subscription request */
export interface CreateSubscriptionRequest {
  tenantId: string;
  planId: string;
  billingCycle: BillingCycle;
  paymentMethodId: string;
  addons?: string[];
}

/** Subscription usage */
export interface SubscriptionUsage extends BaseEntity {
  tenantId: string;
  subscriptionId: string;
  products: number;
  orders: number;
  storage: number;
  users: number;
  apiCalls: number;
  period: string;
}
