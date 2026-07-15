import { z } from 'zod';
export declare const getColumnsSchema: z.ZodObject<{
    boardId: z.ZodString;
}, z.core.$strip>;
export type GetColumnsDto = z.infer<typeof getColumnsSchema>;
//# sourceMappingURL=get-columns.schema.d.ts.map