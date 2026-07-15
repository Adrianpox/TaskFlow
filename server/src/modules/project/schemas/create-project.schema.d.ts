import { z } from 'zod';
export declare const createProjectSchema: z.ZodObject<{
    workspaceId: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateProjectDto = z.infer<typeof createProjectSchema>;
//# sourceMappingURL=create-project.schema.d.ts.map