import type { Request, Response, NextFunction } from 'express';

export const listingController = {
  getAll: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(200).json({
      success: true,
      data: [],
      pagination: {
        page: 1,
        limit: 10,
        total: 0,
      },
    });
  },

  getById: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Pregled oglasa još nije implementiran.',
    });
  },

  create: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Kreiranje oglasa još nije implementirano.',
    });
  },

  update: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Izmena oglasa još nije implementirana.',
    });
  },

  remove: async (_req: Request, res: Response, _next: NextFunction): Promise<void> => {
    res.status(501).json({
      success: false,
      message: 'Brisanje oglasa još nije implementirano.',
    });
  },
};
