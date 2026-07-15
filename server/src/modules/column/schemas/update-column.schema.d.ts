import { z } from 'zod';
export declare const updateColumnSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    position: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type UpdateColumnDto = z.infer<typeof updateColumnSchema>;
//# sourceMappingURL=update-column.schema.d.ts.map