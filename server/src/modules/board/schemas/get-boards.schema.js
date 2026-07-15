import { z } from 'zod';
export const getBoardsSchema = z.object({
    projectId: z.string().cuid(),
});
//# sourceMappingURL=get-boards.schema.js.map