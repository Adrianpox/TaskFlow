import { z } from 'zod';
export const registerSchema = z.object({
    email: z.email(),
    password: z.string().min(8),
    firstName: z.string().min(2).max(50),
    lastName: z.string().max(50).optional(),
});
//# sourceMappingURL=register.schema.js.map