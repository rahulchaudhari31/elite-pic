import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';
import { submitContact } from '../controllers/contactController.js';
import { submitConsultation } from '../controllers/consultationController.js';
import { getBlog, getBlogs } from '../controllers/blogController.js';
import { subscribe } from '../controllers/newsletterController.js';
import {
  contactRules,
  consultationRules,
  handleValidation,
  newsletterRules,
} from '../middleware/validate.js';
import { formLimiter } from '../middleware/rateLimit.js';

const router = Router();

router.get('/health', getHealth);

router.post('/contact', formLimiter, contactRules, handleValidation, submitContact);
router.post(
  '/consultation',
  formLimiter,
  consultationRules,
  handleValidation,
  submitConsultation
);

router.post('/newsletter', formLimiter, newsletterRules, handleValidation, subscribe);

router.get('/blogs', getBlogs);
router.get('/blogs/:slug', getBlog);

export default router;
