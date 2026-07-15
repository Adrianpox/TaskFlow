import { z } from 'zod';

export const getTasksSchema = z.object({
  columnId: z.string().cuid(),
});

export type GetTasksDto = z.infer<typeof getTasksSchema>;
