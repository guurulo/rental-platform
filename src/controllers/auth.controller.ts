import type { Request, Response, NextFunction } from 'express';

export const authController = {
  register: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Registracija još nije implementirana.',
    });
  },

  login: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Prijava još nije implementirana.',
    });
  },

  refresh: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Osvežavanje tokena još nije implementirano.',
    });
  },

  logout: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Odjava još nije implementirana.',
    });
  },
};
