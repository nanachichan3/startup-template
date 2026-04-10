import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

export const startupRouter = Router();

interface Startup {
  id: string;
  name: string;
  description: string;
  stage: string;
  createdAt: string;
  updatedAt: string;
}

// In-memory store (replace with PostgreSQL in production)
const startups: Map<string, Startup> = new Map();

// Create a new startup
startupRouter.post('/', async (req: Request, res: Response) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const startup: Startup = {
    id: uuidv4(),
    name,
    description: description || '',
    stage: 'Ideation',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  startups.set(startup.id, startup);

  console.log(`[Startups] Created: ${startup.name} (${startup.id})`);

  return res.status(201).json(startup);
});

// Get all startups
startupRouter.get('/', async (_req: Request, res: Response) => {
  const allStartups = Array.from(startups.values());
  return res.json({ startups: allStartups, count: allStartups.length });
});

// Get startup by ID
startupRouter.get('/:id', async (req: Request, res: Response) => {
  const startup = startups.get(req.params.id);

  if (!startup) {
    return res.status(404).json({ error: 'Startup not found' });
  }

  return res.json(startup);
});

// Update startup
startupRouter.put('/:id', async (req: Request, res: Response) => {
  const startup = startups.get(req.params.id);

  if (!startup) {
    return res.status(404).json({ error: 'Startup not found' });
  }

  const { name, description, stage } = req.body;

  const updated: Startup = {
    ...startup,
    name: name || startup.name,
    description: description ?? startup.description,
    stage: stage || startup.stage,
    updatedAt: new Date().toISOString(),
  };

  startups.set(req.params.id, updated);

  console.log(`[Startups] Updated: ${updated.name} -> stage: ${updated.stage}`);

  return res.json(updated);
});

// Delete startup
startupRouter.delete('/:id', async (req: Request, res: Response) => {
  const deleted = startups.delete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: 'Startup not found' });
  }

  return res.status(204).send();
});
