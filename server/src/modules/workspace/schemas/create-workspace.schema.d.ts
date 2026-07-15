import { z } from 'zod';
export declare const createWorkspaceSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateWorkspaceDto = z.infer<typeof createWorkspaceSchema>;
//# sourceMappingURL=create-workspace.schema.d.ts.map