import { z } from 'zod';

export const createColumnSchema = z.object({
  boardId: z.string(),

  name: z.string().min(2, 'Минимум 2 символа').max(100),

  position: z.number(),
});

export type CreateColumnForm = z.infer<typeof createColumnSchema>;
