import { z } from 'zod';

export const createTaskSchema = z.object({
  columnId: z.string().cuid(),

  title: z.string().min(3).max(200),

  description: z.string().max(5000).optional(),

  position: z.number().int().min(0).default(0),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
