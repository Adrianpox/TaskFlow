import { z } from 'zod';

export const registerSchema = z.object({
  firstName: z.string().min(2, 'Минимум 2 символа'),

  lastName: z.string().optional(),

  email: z.email('Некорректный email'),

  password: z.string().min(6, 'Минимум 6 символов'),
});

export type RegisterForm = z.infer<typeof registerSchema>;
