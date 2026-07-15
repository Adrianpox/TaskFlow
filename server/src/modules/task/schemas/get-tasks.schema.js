import { z } from 'zod';
export const getTasksSchema = z.object({
    columnId: z.string().cuid(),
});
//# sourceMappingURL=get-tasks.schema.js.map