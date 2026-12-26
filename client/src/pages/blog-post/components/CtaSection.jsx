import blog from '../../../data/blog.js';
import CTABanner from '../../../components/ui/CTABanner.jsx';
export default function BlogPostCtaSection(){ return (<section className="section section--topless"><CTABanner {...blog.cta} /></section>); }
