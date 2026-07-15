import { z } from 'zod';

export const updateBoardSchema = z.object({
  name: z.string().min(3).max(100).optional(),

  description: z.string().max(500).optional(),

  position: z.number().int().min(0).optional(),
});

export type UpdateBoardDto = z.infer<typeof updateBoardSchema>;
