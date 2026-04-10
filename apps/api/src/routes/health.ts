import { Router, Request, Response } from 'express';

export const healthRouter = Router();

healthRouter.get('/', async (_req: Request, res: Response) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    service: 'startup-template-api',
    version: '0.1.0',
  };

  return res.json(health);
});

healthRouter.get('/ready', async (_req: Request, res: Response) => {
  // Add readiness checks (database, redis, etc.)
  return res.json({ ready: true });
});

healthRouter.get('/live', async (_req: Request, res: Response) => {
  return res.json({ alive: true });
});
