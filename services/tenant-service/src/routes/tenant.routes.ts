/**
 * Tenant management routes.
 *
 * POST   /api/v1/tenants          - Create a new tenant
 * GET    /api/v1/tenants          - List all tenants (admin)
 * GET    /api/v1/tenants/:id      - Get tenant by ID
 * PUT    /api/v1/tenants/:id      - Update tenant
 * DELETE /api/v1/tenants/:id      - Delete tenant (soft)
 * GET    /api/v1/tenants/:id/stats - Get tenant statistics
 * PUT    /api/v1/tenants/:id/settings - Update tenant settings
 * PUT    /api/v1/tenants/:id/branding - Update tenant branding
 * GET    /api/v1/tenants/slug/:slug   - Get tenant by slug
 */

import { Router } from 'express';
import { TenantController } from '../controllers/tenant.controller';

const router = Router();
const tenantController = new TenantController();

router.post('/', tenantController.create);
router.get('/', tenantController.list);
router.get('/:id', tenantController.getById);
router.put('/:id', tenantController.update);
router.delete('/:id', tenantController.delete);
router.get('/:id/stats', tenantController.getStats);
router.put('/:id/settings', tenantController.updateSettings);
router.put('/:id/branding', tenantController.updateBranding);
router.get('/slug/:slug', tenantController.getBySlug);

export { router as tenantRouter };
