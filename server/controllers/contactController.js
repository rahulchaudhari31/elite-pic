import asyncHandler from '../utils/asyncHandler.js';
import { createReference, persistContact } from '../utils/storage.js';
import {
  sendContactAcknowledgement,
  sendContactNotification,
} from '../utils/mailer.js';

export const submitContact = asyncHandler(async (req, res) => {
  const payload = {
    reference: createReference('EPC'),
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone || '',
    service: req.body.service,
    message: req.body.message,
    heardFrom: req.body.heardFrom || '',
    source: req.body.source || 'contact-page',
    ip: req.ip || '',
    userAgent: req.get('user-agent') || '',
  };

  const saved = await persistContact(payload);

  await Promise.allSettled([
    sendContactNotification(payload),
    sendContactAcknowledgement(payload),
  ]);

  res.status(201).json({
    message:
      'Thank you for contacting ElitePic. Your enquiry has been received and a member of our team will be in touch within one working day.',
    reference: saved.reference,
    id: saved._id,
  });
});

export default { submitContact };
