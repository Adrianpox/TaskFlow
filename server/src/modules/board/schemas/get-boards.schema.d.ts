import { z } from 'zod';
export declare const getBoardsSchema: z.ZodObject<{
    projectId: z.ZodString;
}, z.core.$strip>;
export type GetBoardsDto = z.infer<typeof getBoardsSchema>;
//# sourceMappingURL=get-boards.schema.d.ts.map