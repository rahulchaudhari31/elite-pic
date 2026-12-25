import rateLimit from 'express-rate-limit';
import env from '../config/env.js';

const message = {
  message: 'Too many requests. Please wait a moment and try again.',
};

export const apiLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message,
});

export const formLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.formMax,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  message: {
    message:
      'Too many form submissions from this device. Please wait 15 minutes or call us on 0121 778 2400.',
  },
});

export default { apiLimiter, formLimiter };
