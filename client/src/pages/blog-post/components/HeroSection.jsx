import PageHero from '../../../components/layout/PageHero.jsx';
export default function BlogPostHeroSection({ post }) {
  if (!post) return null;
  return <PageHero eyebrow={post.category} title={post.title} subtitle={post.excerpt} breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: post.title }]} />;
}
