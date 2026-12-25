import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, required: true, index: true },
    author: { type: String, required: true, trim: true },
    readTime: { type: String, required: true, trim: true },
    date: { type: Date, required: true, index: true },
    image: { type: String, default: '' },
    tags: { type: [String], default: [] },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

blogSchema.index({ date: -1 });

export default mongoose.models.Blog || mongoose.model('Blog', blogSchema);
