/**
 * Domain management routes.
 *
 * POST   /api/v1/domains           - Add a custom domain
 * GET    /api/v1/domains           - List domains for tenant
 * GET    /api/v1/domains/:id       - Get domain details
 * DELETE /api/v1/domains/:id       - Remove a domain
 * POST   /api/v1/domains/:id/verify - Verify domain DNS
 * GET    /api/v1/domains/:id/dns   - Get DNS records to configure
 */

import { Router } from 'express';
import { DomainController } from '../controllers/domain.controller';

const router = Router();
const controller = new DomainController();

router.post('/', controller.addDomain);
router.get('/', controller.listDomains);
router.get('/:id', controller.getDomain);
router.delete('/:id', controller.removeDomain);
router.post('/:id/verify', controller.verifyDomain);
router.get('/:id/dns', controller.getDnsRecords);

export { router as domainRouter };
