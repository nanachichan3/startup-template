import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { config } from './config';
import { startupRouter } from './routes/startup';
import { healthRouter } from './routes/health';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/startups', startupRouter);
app.use('/health', healthRouter);

// Error handling
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Error]', err.message);
  res.status(500).json({ error: err.message });
});

// Start server
const PORT = config.port || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Startup API running on port ${PORT}`);
  console.log(`   Environment: ${config.nodeEnv}`);
  console.log(`   Database: ${config.databaseUrl ? 'connected' : 'not configured'}`);
});

export default app;
