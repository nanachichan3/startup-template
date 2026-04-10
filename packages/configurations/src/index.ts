/**
 * @startup-template/configurations
 * 
 * Centralized configuration for Startup Template including:
 * - Brand defaults
 * - Environment configuration
 * - Feature flags
 * - API settings
 */

import { z } from 'zod';

// --- Brand Configuration ---
export interface BrandConfig {
  name: string;
  tagline: string;
  description: string;
  website: string;
  supportEmail: string;
  logo?: string;
  favicon?: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    destructive: string;
    border: string;
  };
}

export const defaultBrandConfig: BrandConfig = {
  name: 'My Startup',
  tagline: 'Building the future',
  description: 'A startup created with the Startup Factory',
  website: 'https://mystartup.com',
  supportEmail: 'support@mystartup.com',
  colors: {
    primary: '#2563eb',
    secondary: '#7c3aed',
    accent: '#06b6d4',
    background: '#ffffff',
    foreground: '#0f172a',
    muted: '#f1f5f9',
    destructive: '#dc2626',
    border: '#e2e8f0',
  },
};

// --- Environment Schema ---
export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().min(1024).max(65535).default(3000),
  API_PREFIX: z.string().default('/api'),
  
  // Database
  DATABASE_URL: z.string().url(),
  DATABASE_POOL_SIZE: z.coerce.number().min(1).max(100).default(10),
  
  // Redis
  REDIS_URL: z.string().url(),
  REDIS_TTL: z.coerce.number().min(1).default(3600),
  
  // Temporal (optional)
  TEMPORAL_ADDRESS: z.string().optional(),
  TEMPORAL_NAMESPACE: z.string().default('default'),
  
  // Authentication
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRY: z.string().default('7d'),
  
  // External APIs
  OPENROUTER_API_KEY: z.string().optional(),
  
  // Feature flags
  ENABLE_SWAGGER: z.enum(['true', 'false']).default('true'),
  ENABLE_METRICS: z.enum(['true', 'false']).default('false'),
  ENABLE_TRACING: z.enum(['true', 'false']).default('false'),
});

export type EnvConfig = z.infer<typeof EnvSchema>;

// --- Feature Flags ---
export interface FeatureFlags {
  enableSwagger: boolean;
  enableMetrics: boolean;
  enableTracing: boolean;
  enableEmailVerification: boolean;
  enableTwoFactorAuth: boolean;
  enableApiVersioning: boolean;
}

export const defaultFeatureFlags: FeatureFlags = {
  enableSwagger: true,
  enableMetrics: false,
  enableTracing: false,
  enableEmailVerification: true,
  enableTwoFactorAuth: false,
  enableApiVersioning: true,
};

// --- API Configuration ---
export interface ApiConfig {
  prefix: string;
  version: string;
  rateLimit: {
    windowMs: number;
    maxRequests: number;
  };
  cors: {
    origins: string[];
    methods: string[];
    headers: string[];
  };
  bodyLimit: string;
}

export const defaultApiConfig: ApiConfig = {
  prefix: '/api',
  version: 'v1',
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
  },
  cors: {
    origins: ['http://localhost:3000', 'http://localhost:5173'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    headers: ['Content-Type', 'Authorization'],
  },
  bodyLimit: '1mb',
};

// --- Database Configuration ---
export interface DatabaseConfig {
  url: string;
  poolSize: number;
  ssl: boolean;
  logging: boolean;
  migrationsPath: string;
}

export const defaultDatabaseConfig: DatabaseConfig = {
  url: 'postgresql://postgres:postgres@localhost:5432/startup_factory',
  poolSize: 10,
  ssl: false,
  logging: false,
  migrationsPath: './migrations',
};

// --- Configuration Factory ---
export function createConfig(overrides?: Partial<{
  brand: Partial<BrandConfig>;
  env: Partial<EnvConfig>;
  features: Partial<FeatureFlags>;
  api: Partial<ApiConfig>;
  database: Partial<DatabaseConfig>;
}>): {
  brand: BrandConfig;
  env: EnvConfig;
  features: FeatureFlags;
  api: ApiConfig;
  database: DatabaseConfig;
} {
  return {
    brand: { ...defaultBrandConfig, ...overrides?.brand },
    env: { ...process.env as any, ...overrides?.env },
    features: { ...defaultFeatureFlags, ...overrides?.features },
    api: { ...defaultApiConfig, ...overrides?.api },
    database: { ...defaultDatabaseConfig, ...overrides?.database },
  };
}

// --- Validation Helper ---
export function validateEnv(): EnvConfig | null {
  try {
    return EnvSchema.parse(process.env);
  } catch (error) {
    console.error('Invalid environment configuration:', error);
    return null;
  }
}
