import { z } from 'zod';
export declare const createColumnSchema: z.ZodObject<{
    boardId: z.ZodString;
    name: z.ZodString;
    position: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type CreateColumnDto = z.infer<typeof createColumnSchema>;
//# sourceMappingURL=create-column.schema.d.ts.map