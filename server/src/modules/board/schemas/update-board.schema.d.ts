import { z } from 'zod';
export declare const updateBoardSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    position: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type UpdateBoardDto = z.infer<typeof updateBoardSchema>;
//# sourceMappingURL=update-board.schema.d.ts.map