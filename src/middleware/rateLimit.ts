import rateLimit from 'express-rate-limit';

/** 100 requests per minute per user (by IP when unauthenticated) */
export const generalRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Previše zahteva. Pokušajte ponovo kasnije.',
  },
});

/** 20 login attempts per IP per day */
export const loginRateLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Previše pokušaja prijave. Pokušajte ponovo sutra.',
  },
});
