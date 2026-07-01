import { z } from 'zod';

export const createListingSchema = z.object({
  title: z.string().min(5, 'Naslov mora imati najmanje 5 karaktera.').max(200),
  description: z
    .string()
    .min(20, 'Opis mora imati najmanje 20 karaktera.')
    .max(5000),
  pricePerDay: z.coerce.number().positive('Cena mora biti pozitivna.'),
  city: z.string().min(2, 'Grad je obavezan.').max(100),
  address: z.string().min(5, 'Adresa je obavezna.').max(300),
  category: z.enum(['apartment', 'house', 'room', 'vehicle', 'equipment']),
});

export const listingIdParamSchema = z.object({
  id: z.string().uuid('Neispravan ID oglasa.'),
});

export const listListingsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  city: z.string().optional(),
  category: z.enum(['apartment', 'house', 'room', 'vehicle', 'equipment']).optional(),
});

export type CreateListingInput = z.infer<typeof createListingSchema>;
export type ListListingsQuery = z.infer<typeof listListingsQuerySchema>;
