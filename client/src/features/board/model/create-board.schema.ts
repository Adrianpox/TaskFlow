import { z } from 'zod';

export const createBoardSchema = z.object({
  projectId: z.string(),

  name: z.string().min(3, 'Минимум 3 символа').max(100),

  description: z.string().optional(),

  position: z.number(),
});

export type CreateBoardForm = z.infer<typeof createBoardSchema>;
