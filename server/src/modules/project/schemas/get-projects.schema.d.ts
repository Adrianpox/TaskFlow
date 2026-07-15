import { z } from 'zod';
export declare const getProjectsSchema: z.ZodObject<{
    workspaceId: z.ZodString;
}, z.core.$strip>;
export type GetProjectsDto = z.infer<typeof getProjectsSchema>;
//# sourceMappingURL=get-projects.schema.d.ts.map