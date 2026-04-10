import { z } from 'zod';

/**
 * Startup lifecycle stages
 */
export const StartupStageSchema = z.enum([
  'Ideation',
  'Validation',
  'Prototype',
  'MVP',
  'Growth',
  'Scale',
  'Optimize',
  'Exit',
]);
export type StartupStage = z.infer<typeof StartupStageSchema>;

/**
 * Startup creation schema
 */
export const CreateStartupSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  founderId: z.string().uuid().optional(),
});
export type CreateStartupInput = z.infer<typeof CreateStartupSchema>;

/**
 * Startup update schema
 */
export const UpdateStartupSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(1000).optional(),
  stage: StartupStageSchema.optional(),
});
export type UpdateStartupInput = z.infer<typeof UpdateStartupSchema>;

/**
 * Full Startup schema
 */
export const StartupSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().optional(),
  stage: StartupStageSchema,
  founderId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Startup = z.infer<typeof StartupSchema>;
