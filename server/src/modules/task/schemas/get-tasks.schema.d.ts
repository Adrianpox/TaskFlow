import { z } from 'zod';
export declare const getTasksSchema: z.ZodObject<{
    columnId: z.ZodString;
}, z.core.$strip>;
export type GetTasksDto = z.infer<typeof getTasksSchema>;
//# sourceMappingURL=get-tasks.schema.d.ts.map