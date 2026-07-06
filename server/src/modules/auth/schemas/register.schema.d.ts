import { z } from 'zod';
export declare const registerSchema: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RegisterDto = z.infer<typeof registerSchema>;
//# sourceMappingURL=register.schema.d.ts.map