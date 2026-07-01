import { Router } from 'express';
import { listingController } from '../controllers/listing.controller.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createListingSchema,
  listingIdParamSchema,
  listListingsQuerySchema,
} from '../schemas/listing.schema.js';

const router = Router();

router.get('/', validate(listListingsQuerySchema, 'query'), listingController.getAll);
router.get(
  '/:id',
  validate(listingIdParamSchema, 'params'),
  listingController.getById,
);
router.post('/', authenticate, validate(createListingSchema), listingController.create);
router.patch(
  '/:id',
  authenticate,
  validate(listingIdParamSchema, 'params'),
  listingController.update,
);
router.delete(
  '/:id',
  authenticate,
  validate(listingIdParamSchema, 'params'),
  listingController.remove,
);

export default router;
