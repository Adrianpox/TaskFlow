import { z } from 'zod';

export const updateColumnSchema = z.object({
  name: z.string().min(3).max(100).optional(),

  position: z.number().int().min(0).optional(),
});

export type UpdateColumnDto = z.infer<typeof updateColumnSchema>;
