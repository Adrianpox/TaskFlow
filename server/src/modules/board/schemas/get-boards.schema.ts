import { z } from 'zod';

export const getBoardsSchema = z.object({
  projectId: z.string().cuid(),
});

export type GetBoardsDto = z.infer<typeof getBoardsSchema>;
