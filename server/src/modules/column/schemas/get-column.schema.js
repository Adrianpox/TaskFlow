import { z } from 'zod';
export const getColumnsSchema = z.object({
    boardId: z.string().cuid(),
});
//# sourceMappingURL=get-column.schema.js.map