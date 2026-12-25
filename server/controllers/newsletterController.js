import asyncHandler from '../utils/asyncHandler.js';
import { persistSubscriber } from '../utils/storage.js';

export const subscribe = asyncHandler(async (req, res) => {
  const saved = await persistSubscriber({
    email: req.body.email,
    source: req.body.source || 'blog-newsletter',
    ip: req.ip || '',
    userAgent: req.get('user-agent') || '',
  });

  res.status(saved.duplicate ? 200 : 201).json({
    message: saved.duplicate
      ? 'You are already subscribed. Thank you for following ElitePic.'
      : 'Thank you for subscribing. We will only send occasional updates that matter.',
    subscribed: true,
    duplicate: Boolean(saved.duplicate),
  });
});

export default { subscribe };
