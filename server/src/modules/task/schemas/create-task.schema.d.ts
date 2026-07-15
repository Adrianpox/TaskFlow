import { z } from 'zod';
export declare const createTaskSchema: z.ZodObject<{
    columnId: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    position: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type CreateTaskDto = z.infer<typeof createTaskSchema>;
//# sourceMappingURL=create-task.schema.d.ts.map