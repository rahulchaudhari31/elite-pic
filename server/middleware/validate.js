import { body, validationResult } from 'express-validator';
import { SERVICES } from '../data/services.js';

const nameRule = body('name')
  .trim()
  .isLength({ min: 2, max: 120 })
  .withMessage('Please provide your full name.');

const emailRule = body('email')
  .trim()
  .isEmail()
  .withMessage('Please provide a valid email address.')
  .normalizeEmail({ gmail_remove_dots: false });

const phoneRule = body('phone')
  .trim()
  .isLength({ min: 6, max: 30 })
  .withMessage('Please provide a valid phone number.')
  .matches(/^[+()\d\s-]+$/)
  .withMessage('Phone numbers can only contain digits, spaces, brackets, + and -.');

const optionalPhoneRule = body('phone')
  .optional({ values: 'falsy' })
  .trim()
  .isLength({ min: 6, max: 30 })
  .withMessage('Please provide a valid phone number.')
  .matches(/^[+()\d\s-]+$/)
  .withMessage('Phone numbers can only contain digits, spaces, brackets, + and -.');

function futureDateRule(field) {
  return body(field)
    .trim()
    .isISO8601()
    .withMessage('Please choose a valid preferred date.')
    .bail()
    .custom((value) => {
      const chosen = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(chosen.getTime()) || chosen < today) {
        throw new Error('Please choose today or a future date.');
      }
      return true;
    });
}

export const contactRules = [
  nameRule,
  emailRule,
  optionalPhoneRule,
  body('service')
    .trim()
    .isIn(SERVICES)
    .withMessage('Please select a valid service of interest.'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 4000 })
    .withMessage('Please tell us a little about your situation (at least 10 characters).'),
  body('heardFrom').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
];

export const newsletterRules = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail({ gmail_remove_dots: false }),
];

export const consultationRules = [
  nameRule,
  emailRule,
  phoneRule,
  body('visaType')
    .trim()
    .isIn(SERVICES)
    .withMessage('Please select a valid visa type.'),
  futureDateRule('preferredDate'),
  body('message').optional({ values: 'falsy' }).trim().isLength({ max: 2000 }),
];

export function handleValidation(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((error) => ({
    field: error.path,
    message: error.msg,
  }));

  return res.status(422).json({
    message: errors[0]?.message || 'Please check the form and try again.',
    errors,
  });
}
