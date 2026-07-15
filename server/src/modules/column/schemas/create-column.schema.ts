import { z } from 'zod';

export const createColumnSchema = z.object({
  boardId: z.string().cuid(),

  name: z.string().min(3).max(100),

  position: z.number().int().min(0).default(0),
});

export type CreateColumnDto = z.infer<typeof createColumnSchema>;
