import { z } from 'zod';
export const getProjectsSchema = z.object({
    workspaceId: z.string().cuid(),
});
//# sourceMappingURL=get-projects.schema.js.map