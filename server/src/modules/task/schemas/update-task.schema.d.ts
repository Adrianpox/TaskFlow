import { z } from 'zod';
export declare const updateTaskSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    position: z.ZodOptional<z.ZodNumber>;
    columnId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;
//# sourceMappingURL=update-task.schema.d.ts.map