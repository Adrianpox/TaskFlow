import { z } from 'zod';

export const createBoardSchema = z.object({
  projectId: z.string().cuid(),

  name: z.string().min(3).max(100),

  description: z.string().max(500).optional(),

  position: z.number().int().min(0).default(0),
});

export type CreateBoardDto = z.infer<typeof createBoardSchema>;
