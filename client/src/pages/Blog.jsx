import { useEffect, useMemo, useState } from 'react';
import blog from '../data/blog.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import Icon from '../components/ui/Icon.jsx';
import { apiRequest } from '../lib/api.js';
import { useToast } from '../context/ToastContext.jsx';

const FALLBACK_IMAGES = [blog.posts[0].image, blog.posts[1].image, blog.posts[2].image];

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function normalisePost(post, index) {
  return {
    id: post.slug || post.id || `post-${index}`,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date:
      typeof post.date === 'string' && post.date.includes('T')
        ? formatDate(post.date)
        : post.date,
    readTime: post.readTime,
    author: post.author,
    image: post.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length],
  };
}

export default function Blog() {
  const { hero, categories: fallbackCategories, posts: fallbackPosts, cta } = blog;
  const [activeCategory, setActiveCategory] = useState('All');
  const [posts, setPosts] = useState(() => fallbackPosts.map(normalisePost));
  const [categories, setCategories] = useState(fallbackCategories);
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    apiRequest('/api/blogs', { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        const incoming = Array.isArray(data?.blogs) ? data.blogs : [];

        if (incoming.length > 0) {
          setPosts(incoming.map(normalisePost));
        }

        if (Array.isArray(data?.categories) && data.categories.length > 0) {
          setCategories(data.categories);
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.info('[blog] Using bundled articles. API unavailable:', error.message);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const visiblePosts = useMemo(
    () =>
      activeCategory === 'All'
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [activeCategory, posts]
  );

  const handleNewsletter = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;

    setSubscribing(true);
    try {
      const data = await apiRequest('/api/newsletter', {
        method: 'POST',
        body: { email: email.trim(), source: 'blog-newsletter' },
      });
      toast.success(data.message || 'Thank you for subscribing to ElitePic updates.', {
        title: 'You are subscribed',
      });
      setEmail('');
    } catch (error) {
      toast.error(error.message || 'We could not add your email. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
      <PageHero {...hero} />

      <section className="section">
        <div className="container">
          <div className="pill-row" style={{ marginBottom: 40, justifyContent: 'center' }}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`pill ${activeCategory === category ? 'pill--blue' : ''}`.trim()}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="post-grid">
            {visiblePosts.map((post) => (
              <article key={post.id} className="post-card">
                <div className="post-card__media">
                  <img
                    src={post.image}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span className="post-card__tag">{post.category}</span>
                </div>
                <div className="post-card__body">
                  <div className="post-card__meta">
                    <span>
                      <Icon name="calendar" size={14} />
                      {post.date}
                    </span>
                    <span>
                      <Icon name="clock" size={14} />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="post-card__title">{post.title}</h3>
                  <p className="post-card__excerpt">{post.excerpt}</p>
                  <span className="link-arrow post-card__link">
                    Guidance from our team
                    <Icon name="arrow-right" size={16} />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {visiblePosts.length === 0 && (
            <p className="text-center muted">No articles in this category yet. Check back soon.</p>
          )}
        </div>
      </section>

      <section className="section section--card">
        <div className="container container--narrow text-center">
          <SectionHeading
            eyebrow="Stay informed"
            title="Immigration changes, straight to your inbox"
            text="Occasional updates on the rules that matter, written in plain English. No spam."
          />
          <form
            className="mx-auto"
            style={{ display: 'flex', gap: 12, maxWidth: 520, flexWrap: 'wrap', justifyContent: 'center' }}
            onSubmit={handleNewsletter}
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              style={{
                flex: '1 1 240px',
                padding: '13px 16px',
                border: '1px solid var(--border-strong)',
                borderRadius: 10,
                background: '#fff',
                fontSize: '0.92rem',
              }}
            />
            <button type="submit" className="btn btn--primary" disabled={subscribing}>
              {subscribing ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner {...cta} />
      </section>
    </>
  );
}
