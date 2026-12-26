import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import blog from '../../data/blog.js';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import { apiRequest } from '../../lib/api.js';
import BlogPostHeroSection from './components/HeroSection.jsx';
import BlogPostArticleSection from './components/ArticleSection.jsx';
import BlogPostRelatedSection from './components/RelatedSection.jsx';
import BlogPostCtaSection from './components/CtaSection.jsx';

const FALLBACK_IMAGES = [blog.posts[0].image, blog.posts[1].image, blog.posts[2].image];
function formatDate(value) { const date = new Date(value); if (Number.isNaN(date.getTime())) return value; return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
function normalisePost(post, index = 0) { if (!post) return null; return { id: post.slug || post.id || `post-${index}`, slug: post.slug || post.id || `post-${index}`, title: post.title, excerpt: post.excerpt || '', content: post.content || '', category: post.category || 'Insights', date: typeof post.date === 'string' && post.date.includes('T') ? formatDate(post.date) : post.date, readTime: post.readTime || '5 min read', author: post.author || 'ElitePic Team', image: post.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length], tags: Array.isArray(post.tags) ? post.tags : [] }; }
function toParagraphs(content) { if (Array.isArray(content)) return content.filter(Boolean); if (typeof content !== 'string') return []; return content.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean); }

export default function BlogPost({ slug: slugProp } = {}) {
  const params = useParams();
  const slug = slugProp || params.slug;
  const fallbackPost = useMemo(() => normalisePost(blog.posts.find((post) => (post.slug || post.id) === slug) || null), [slug]);
  const [post, setPost] = useState(fallbackPost);
  const [loading, setLoading] = useState(!fallbackPost);
  const [notFound, setNotFound] = useState(!fallbackPost);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setPost(fallbackPost); setNotFound(!fallbackPost); setLoading(!fallbackPost);
    apiRequest(`/api/blogs/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then((data) => { if (cancelled) return; const incoming = data?.blog ? normalisePost(data.blog) : null; if (incoming) { setPost(incoming); setNotFound(false); } })
      .catch((error) => { if (cancelled || error.name === 'AbortError') return; if (!fallbackPost) setNotFound(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; controller.abort(); };
  }, [slug, fallbackPost]);

  if (loading && !post) return (<section className="section"><div className="container container--narrow text-center"><p className="muted">Loading article...</p></div></section>);
  if (notFound || !post) return (<><BlogPostHeroSection post={{ category: 'Insights', title: 'Article not found', excerpt: 'The article you are looking for may have been moved or is no longer available.' }} /><section className="section"><div className="container container--narrow text-center"><p className="lead muted" style={{ marginBottom: 24 }}>Browse our latest immigration insights for practical guidance.</p><Button to="/blog" arrow>Back to blog</Button></div></section></>);
  const paragraphs = toParagraphs(post.content);
  const related = blog.posts.filter((item) => (item.slug || item.id) !== post.slug).slice(0, 2).map((item, index) => normalisePost(item, index));
  return (<>
    <BlogPostHeroSection post={post} />
    <BlogPostArticleSection post={post} paragraphs={paragraphs} />
    <section className="section section--tight"><div className="container container--narrow"><div className="article-actions" style={{marginTop:0}}><Link to="/blog" className="link-arrow"><Icon name="arrow-right" size={16} style={{ transform: 'rotate(180deg)' }} />Back to all articles</Link><Button to="/contact" arrow>Book a consultation</Button></div></div></section>
    <BlogPostRelatedSection related={related} />
    <BlogPostCtaSection />
  </>);
}

export { BlogPostHeroSection, BlogPostArticleSection, BlogPostRelatedSection, BlogPostCtaSection };
