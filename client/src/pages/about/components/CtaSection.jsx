import about from '../../../data/about.js';
import CTABanner from '../../../components/ui/CTABanner.jsx';
export default function AboutCtaSection(){ return (<section className="section section--topless"><CTABanner {...about.cta} /></section>); }
