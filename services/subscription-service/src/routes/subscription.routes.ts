/**
 * Subscription routes.
 *
 * Plans:
 *   GET    /api/v1/subscriptions/plans         - List available plans
 *   GET    /api/v1/subscriptions/plans/:id      - Get plan details
 *   POST   /api/v1/subscriptions/plans          - Create a plan (admin)
 *   PUT    /api/v1/subscriptions/plans/:id      - Update a plan (admin)
 *
 * Subscriptions:
 *   POST   /api/v1/subscriptions                - Create subscription
 *   GET    /api/v1/subscriptions/current         - Get current subscription
 *   PUT    /api/v1/subscriptions/current/upgrade - Upgrade subscription
 *   POST   /api/v1/subscriptions/current/cancel  - Cancel subscription
 *   GET    /api/v1/subscriptions/usage           - Get usage statistics
 *
 * Add-ons:
 *   GET    /api/v1/subscriptions/addons          - List available add-ons
 *   POST   /api/v1/subscriptions/addons/:id      - Activate an add-on
 *   DELETE /api/v1/subscriptions/addons/:id      - Deactivate an add-on
 */

import { Router } from 'express';
import { SubscriptionController } from '../controllers/subscription.controller';

const router = Router();
const controller = new SubscriptionController();

// Plans
router.get('/plans', controller.listPlans);
router.get('/plans/:id', controller.getPlan);
router.post('/plans', controller.createPlan);
router.put('/plans/:id', controller.updatePlan);

// Subscriptions
router.post('/', controller.createSubscription);
router.get('/current', controller.getCurrentSubscription);
router.put('/current/upgrade', controller.upgradeSubscription);
router.post('/current/cancel', controller.cancelSubscription);
router.get('/usage', controller.getUsage);

// Add-ons
router.get('/addons', controller.listAddons);
router.post('/addons/:id', controller.activateAddon);
router.delete('/addons/:id', controller.deactivateAddon);

export { router as subscriptionRouter };
