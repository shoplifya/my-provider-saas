/**
 * Payment routes.
 *
 * POST   /api/v1/payments/process     - Process a payment
 * GET    /api/v1/payments/:id         - Get payment details
 * GET    /api/v1/payments             - List payments for tenant
 * POST   /api/v1/payments/:id/refund  - Refund a payment
 * POST   /api/v1/payments/webhook/:gateway - Handle payment webhook
 * GET    /api/v1/payments/gateways    - List configured gateways
 * POST   /api/v1/payments/gateways    - Configure a payment gateway
 * PUT    /api/v1/payments/gateways/:id - Update gateway configuration
 */

import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';

const router = Router();
const paymentController = new PaymentController();

router.post('/process', paymentController.processPayment);
router.get('/:id', paymentController.getPayment);
router.get('/', paymentController.listPayments);
router.post('/:id/refund', paymentController.refundPayment);
router.post('/webhook/:gateway', paymentController.handleWebhook);
router.get('/gateways', paymentController.listGateways);
router.post('/gateways', paymentController.configureGateway);
router.put('/gateways/:id', paymentController.updateGateway);

export { router as paymentRouter };
