import { z } from 'zod';

export const createWorkspaceSchema = z.object({
  name: z.string().min(3, 'Минимум 3 символа').max(50, 'Максимум 50 символов'),

  description: z.string().max(200, 'Максимум 200 символов').optional(),
});

export type CreateWorkspaceForm = z.infer<typeof createWorkspaceSchema>;
