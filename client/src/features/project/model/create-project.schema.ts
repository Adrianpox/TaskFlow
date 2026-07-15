import { z } from 'zod';

export const createProjectSchema = z.object({
  workspaceId: z.string(),

  name: z.string().min(3, 'Минимум 3 символа').max(100),

  description: z.string().optional(),

  color: z.string().optional(),

  icon: z.string().optional(),
});

export type CreateProjectForm = z.infer<typeof createProjectSchema>;
