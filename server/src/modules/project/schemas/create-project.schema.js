import { z } from 'zod';
export const createProjectSchema = z.object({
    workspaceId: z.string().cuid(),
    name: z.string().min(3).max(100),
    description: z.string().max(500).optional(),
    color: z.string().max(20).optional(),
    icon: z.string().max(50).optional(),
});
//# sourceMappingURL=create-project.schema.js.map