/**
 * Analytics routes.
 *
 * Events:
 *   POST /api/v1/analytics/events          - Track an event
 *   GET  /api/v1/analytics/events           - List events
 *
 * Dashboard:
 *   GET  /api/v1/analytics/summary          - Get analytics summary
 *   GET  /api/v1/analytics/sales            - Get sales analytics
 *   GET  /api/v1/analytics/traffic          - Get traffic analytics
 *   GET  /api/v1/analytics/products         - Get product analytics
 *
 * Pixels:
 *   GET    /api/v1/analytics/pixels         - List pixel configurations
 *   POST   /api/v1/analytics/pixels         - Add a pixel
 *   PUT    /api/v1/analytics/pixels/:id     - Update a pixel
 *   DELETE /api/v1/analytics/pixels/:id     - Remove a pixel
 */

import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';

const router = Router();
const controller = new AnalyticsController();

// Events
router.post('/events', controller.trackEvent);
router.get('/events', controller.listEvents);

// Dashboard
router.get('/summary', controller.getSummary);
router.get('/sales', controller.getSalesAnalytics);
router.get('/traffic', controller.getTrafficAnalytics);
router.get('/products', controller.getProductAnalytics);

// Pixels
router.get('/pixels', controller.listPixels);
router.post('/pixels', controller.addPixel);
router.put('/pixels/:id', controller.updatePixel);
router.delete('/pixels/:id', controller.removePixel);

export { router as analyticsRouter };
