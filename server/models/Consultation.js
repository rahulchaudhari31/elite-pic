import mongoose from 'mongoose';

const consultationSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    phone: { type: String, required: true, trim: true },
    visaType: { type: String, required: true, trim: true },
    preferredDate: { type: Date, required: true },
    message: { type: String, trim: true, default: '', maxlength: 2000 },
    status: {
      type: String,
      enum: ['new', 'scheduled', 'completed', 'cancelled'],
      default: 'new',
      index: true,
    },
    source: { type: String, default: 'consultation-modal' },
    ip: { type: String, default: '' },
    userAgent: { type: String, default: '' },
  },
  { timestamps: true }
);

consultationSchema.index({ createdAt: -1 });

export default
  mongoose.models.Consultation ||
  mongoose.model('Consultation', consultationSchema);
