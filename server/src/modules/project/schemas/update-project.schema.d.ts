import { z } from 'zod';
export declare const updateProjectSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;
//# sourceMappingURL=update-project.schema.d.ts.map