import asyncHandler from '../utils/asyncHandler.js';
import { getBlogBySlug, listBlogs } from '../utils/storage.js';

export const getBlogs = asyncHandler(async (req, res) => {
  const category =
    typeof req.query.category === 'string' && req.query.category.trim()
      ? req.query.category.trim()
      : undefined;

  const posts = await listBlogs(category);
  const summaries = posts.map(({ content, ...post }) => post);
  const categories = [
    'All',
    ...new Set(posts.map((post) => post.category).filter(Boolean)),
  ];

  res.status(200).json({
    blogs: summaries,
    total: summaries.length,
    categories,
  });
});

export const getBlog = asyncHandler(async (req, res) => {
  const post = await getBlogBySlug(req.params.slug);

  if (!post) {
    res.status(404);
    throw new Error('That article could not be found.');
  }

  res.status(200).json({ blog: post });
});

export default { getBlogs, getBlog };
