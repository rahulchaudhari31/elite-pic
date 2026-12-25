import asyncHandler from '../utils/asyncHandler.js';
import { createReference, persistConsultation } from '../utils/storage.js';
import {
  sendConsultationAcknowledgement,
  sendConsultationNotification,
} from '../utils/mailer.js';

export const submitConsultation = asyncHandler(async (req, res) => {
  const payload = {
    reference: createReference('EPK'),
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    visaType: req.body.visaType,
    preferredDate: new Date(`${req.body.preferredDate}T09:00:00`),
    message: req.body.message || '',
    source: req.body.source || 'consultation-modal',
    ip: req.ip || '',
    userAgent: req.get('user-agent') || '',
  };

  const saved = await persistConsultation(payload);

  await Promise.allSettled([
    sendConsultationNotification(payload),
    sendConsultationAcknowledgement(payload),
  ]);

  res.status(201).json({
    message:
      'Your consultation request has been received. We will contact you shortly to confirm your appointment.',
    reference: saved.reference,
    id: saved._id,
  });
});

export default { submitConsultation };
