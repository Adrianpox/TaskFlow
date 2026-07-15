import { z } from 'zod';

export const getProjectsSchema = z.object({
  workspaceId: z.string().cuid(),
});

export type GetProjectsDto = z.infer<typeof getProjectsSchema>;
