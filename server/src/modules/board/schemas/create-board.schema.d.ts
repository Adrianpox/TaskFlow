import { z } from 'zod';
export declare const createBoardSchema: z.ZodObject<{
    projectId: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    position: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type CreateBoardDto = z.infer<typeof createBoardSchema>;
//# sourceMappingURL=create-board.schema.d.ts.map