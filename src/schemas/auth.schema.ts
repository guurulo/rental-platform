import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Neispravna email adresa.'),
  password: z
    .string()
    .min(8, 'Lozinka mora imati najmanje 8 karaktera.')
    .max(128),
  name: z.string().min(2, 'Ime mora imati najmanje 2 karaktera.').max(100),
});

export const loginSchema = z.object({
  email: z.string().email('Neispravna email adresa.'),
  password: z.string().min(1, 'Lozinka je obavezna.'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token je obavezan.'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
