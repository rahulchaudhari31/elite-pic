import faq from '../../../data/faq.js';
import CTABanner from '../../../components/ui/CTABanner.jsx';
export default function FaqCtaSection(){ return (<section className="section section--topless"><CTABanner {...faq.cta} /></section>); }
