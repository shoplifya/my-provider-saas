/**
 * Health check endpoint.
 * Used by load balancers and Kubernetes probes.
 */

import { Router, Request, Response } from 'express';
import type { HealthCheck } from '@provider/types';

const healthRouter = Router();

const startTime = Date.now();

healthRouter.get('/', (_req: Request, res: Response) => {
  const health: HealthCheck = {
    status: 'healthy',
    service: 'api-gateway',
    version: '1.0.0',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    timestamp: new Date(),
  };

  res.json(health);
});

healthRouter.get('/ready', (_req: Request, res: Response) => {
  res.json({ status: 'ready' });
});

healthRouter.get('/live', (_req: Request, res: Response) => {
  res.json({ status: 'alive' });
});

export { healthRouter };
