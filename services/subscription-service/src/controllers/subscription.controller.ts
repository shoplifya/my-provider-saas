/**
 * Subscription controller.
 *
 * Manages subscription plans with tiered pricing.
 * Each tenant subscribes to a plan that determines their features and limits.
 */

import { Request, Response, NextFunction } from 'express';
import { createLogger } from '@provider/logger';
import { generateId } from '@provider/utils';
import type { Plan, BillingCycle, ApiResponse } from '@provider/types';

const logger = createLogger('subscription-service:controller');

/** Default plans available on the platform */
const DEFAULT_PLANS: Plan[] = [
  {
    id: 'plan_free',
    name: 'Free',
    slug: 'free',
    description: 'Get started with basic features',
    features: [
      { name: 'Products', description: 'Up to 10 products', included: true, limit: 10 },
      { name: 'Orders', description: 'Up to 50 orders/month', included: true, limit: 50 },
      { name: 'Storage', description: '100MB storage', included: true, limit: 100 },
      { name: 'Custom Domain', description: 'Custom domain support', included: false },
      { name: 'AI Features', description: 'AI-powered features', included: false },
      { name: 'Analytics', description: 'Basic analytics', included: true },
    ],
    pricing: [
      { billingCycle: 'monthly' as BillingCycle, price: 0, currency: 'SAR', trialDays: 0 },
    ],
    limits: { maxProducts: 10, maxOrders: 50, maxStorage: 100, maxUsers: 1, maxCustomDomains: 0, apiRateLimit: 60 },
    isActive: true,
    sortOrder: 1,
    isPopular: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'plan_starter',
    name: 'Starter',
    slug: 'starter',
    description: 'Perfect for small businesses',
    features: [
      { name: 'Products', description: 'Up to 100 products', included: true, limit: 100 },
      { name: 'Orders', description: 'Up to 500 orders/month', included: true, limit: 500 },
      { name: 'Storage', description: '1GB storage', included: true, limit: 1024 },
      { name: 'Custom Domain', description: '1 custom domain', included: true, limit: 1 },
      { name: 'AI Features', description: 'Basic AI features', included: true },
      { name: 'Analytics', description: 'Advanced analytics', included: true },
      { name: 'Ads', description: 'Social media ads', included: false },
    ],
    pricing: [
      { billingCycle: 'monthly' as BillingCycle, price: 99, currency: 'SAR', trialDays: 14 },
      { billingCycle: 'yearly' as BillingCycle, price: 990, currency: 'SAR', trialDays: 14 },
    ],
    limits: { maxProducts: 100, maxOrders: 500, maxStorage: 1024, maxUsers: 3, maxCustomDomains: 1, apiRateLimit: 120 },
    isActive: true,
    sortOrder: 2,
    isPopular: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'plan_pro',
    name: 'Professional',
    slug: 'pro',
    description: 'For growing businesses',
    features: [
      { name: 'Products', description: 'Unlimited products', included: true },
      { name: 'Orders', description: 'Unlimited orders', included: true },
      { name: 'Storage', description: '10GB storage', included: true, limit: 10240 },
      { name: 'Custom Domain', description: '5 custom domains', included: true, limit: 5 },
      { name: 'AI Features', description: 'Full AI suite', included: true },
      { name: 'Analytics', description: 'Advanced analytics + reports', included: true },
      { name: 'Ads', description: 'Social media ads', included: true },
      { name: 'Priority Support', description: '24/7 priority support', included: true },
    ],
    pricing: [
      { billingCycle: 'monthly' as BillingCycle, price: 299, currency: 'SAR', trialDays: 14 },
      { billingCycle: 'yearly' as BillingCycle, price: 2990, currency: 'SAR', trialDays: 14 },
    ],
    limits: { maxProducts: -1, maxOrders: -1, maxStorage: 10240, maxUsers: 10, maxCustomDomains: 5, apiRateLimit: 300 },
    isActive: true,
    sortOrder: 3,
    isPopular: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'plan_enterprise',
    name: 'Enterprise',
    slug: 'enterprise',
    description: 'Custom solutions for large organizations',
    features: [
      { name: 'Everything in Pro', description: 'All Pro features included', included: true },
      { name: 'Unlimited Everything', description: 'No limits', included: true },
      { name: 'White Label', description: 'Complete white-label solution', included: true },
      { name: 'Dedicated Support', description: 'Dedicated account manager', included: true },
      { name: 'SLA', description: '99.9% uptime SLA', included: true },
      { name: 'Custom Integrations', description: 'Custom API integrations', included: true },
    ],
    pricing: [
      { billingCycle: 'monthly' as BillingCycle, price: 999, currency: 'SAR' },
      { billingCycle: 'yearly' as BillingCycle, price: 9990, currency: 'SAR' },
    ],
    limits: { maxProducts: -1, maxOrders: -1, maxStorage: -1, maxUsers: -1, maxCustomDomains: -1, apiRateLimit: 1000 },
    isActive: true,
    sortOrder: 4,
    isPopular: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export class SubscriptionController {
  listPlans = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const response: ApiResponse<Plan[]> = { success: true, data: DEFAULT_PLANS };
      res.json(response);
    } catch (error) { next(error); }
  };

  getPlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const plan = DEFAULT_PLANS.find((p) => p.id === req.params.id || p.slug === req.params.id);
      if (!plan) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Plan not found', statusCode: 404 } }); return; }
      res.json({ success: true, data: plan });
    } catch (error) { next(error); }
  };

  createPlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('Creating plan', { name: req.body.name });
      res.status(201).json({ success: true, data: { ...req.body, id: generateId() } });
    } catch (error) { next(error); }
  };

  updatePlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('Updating plan', { planId: req.params.id });
      res.json({ success: true, data: { message: 'Plan updated' } });
    } catch (error) { next(error); }
  };

  createSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { planId, billingCycle } = req.body;
      const tenantId = req.headers['x-tenant-id'] as string;
      const subscription = {
        id: generateId(),
        tenantId,
        planId,
        status: 'trialing',
        billingCycle,
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        addons: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      logger.info('Subscription created', { tenantId, planId, billingCycle });
      res.status(201).json({ success: true, data: subscription });
    } catch (error) { next(error); }
  };

  getCurrentSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tenantId = req.headers['x-tenant-id'] as string;
      logger.info('Getting subscription', { tenantId });
      res.json({ success: true, data: null });
    } catch (error) { next(error); }
  };

  upgradeSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('Upgrading subscription', { newPlanId: req.body.planId });
      res.json({ success: true, data: { message: 'Subscription upgraded' } });
    } catch (error) { next(error); }
  };

  cancelSubscription = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('Cancelling subscription');
      res.json({ success: true, data: { message: 'Subscription will be cancelled at period end' } });
    } catch (error) { next(error); }
  };

  getUsage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tenantId = req.headers['x-tenant-id'] as string;
      res.json({
        success: true,
        data: { tenantId, products: 0, orders: 0, storage: 0, users: 1, apiCalls: 0, period: new Date().toISOString().slice(0, 7) },
      });
    } catch (error) { next(error); }
  };

  listAddons = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const addons = [
        { id: 'addon_ai', name: 'AI Suite', description: 'AI-powered product recommendations and chatbot', price: 49, billingCycle: 'monthly' },
        { id: 'addon_ads', name: 'Social Ads Manager', description: 'Publish ads on social media platforms', price: 79, billingCycle: 'monthly' },
        { id: 'addon_analytics', name: 'Advanced Analytics', description: 'Deep analytics and custom reports', price: 39, billingCycle: 'monthly' },
        { id: 'addon_domains', name: 'Extra Domains', description: '5 additional custom domains', price: 29, billingCycle: 'monthly' },
        { id: 'addon_storage', name: 'Extra Storage', description: '10GB additional storage', price: 19, billingCycle: 'monthly' },
        { id: 'addon_whitelabel', name: 'White Label', description: 'Remove platform branding', price: 99, billingCycle: 'monthly' },
      ];
      res.json({ success: true, data: addons });
    } catch (error) { next(error); }
  };

  activateAddon = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('Activating addon', { addonId: req.params.id });
      res.json({ success: true, data: { message: 'Add-on activated' } });
    } catch (error) { next(error); }
  };

  deactivateAddon = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info('Deactivating addon', { addonId: req.params.id });
      res.json({ success: true, data: { message: 'Add-on deactivated' } });
    } catch (error) { next(error); }
  };
}
