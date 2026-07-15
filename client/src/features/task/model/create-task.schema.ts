import { z } from 'zod';

export const createTaskSchema = z.object({
  columnId: z.string(),

  title: z.string().min(2, 'Минимум 2 символа').max(200, 'Максимум 200 символов'),

  description: z.string().optional(),

  position: z.number().nonnegative(),
});

export type CreateTaskForm = z.infer<typeof createTaskSchema>;
