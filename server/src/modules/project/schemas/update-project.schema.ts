import { z } from 'zod';

export const updateProjectSchema = z.object({
  name: z.string().min(3).max(100).optional(),

  description: z.string().max(500).optional(),

  color: z.string().max(20).optional(),

  icon: z.string().max(50).optional(),
});

export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;
