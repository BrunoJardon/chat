import * as z from 'zod';

export const loginSchema = z.object({
  email: z.email().max(254, 'Max 254 characters'),
  password: z.string().min(8, 'Min 8 characters').max(128, 'Max 128 characters'),
});

export const registerSchema = loginSchema
  .extend({
    name: z.string().min(3, 'Min 3 characters').max(40, 'Max 40 characters'),
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'The passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
