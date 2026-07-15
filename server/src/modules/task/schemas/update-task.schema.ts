import { z } from 'zod';

export const updateTaskSchema = z.object({
  title: z.string().min(3).max(200).optional(),

  description: z.string().max(5000).optional(),

  position: z.number().int().min(0).optional(),

  columnId: z.string().cuid().optional(),
});

export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;
