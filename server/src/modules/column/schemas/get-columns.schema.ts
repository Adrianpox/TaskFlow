import { z } from 'zod';

export const getColumnsSchema = z.object({
  boardId: z.string().cuid(),
});

export type GetColumnsDto = z.infer<typeof getColumnsSchema>;
