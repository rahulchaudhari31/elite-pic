import home from '../../../data/home.js';
import CTABanner from '../../../components/ui/CTABanner.jsx';

export default function HomeCtaSection() {
  const { cta } = home;
  return (
    <section className="section section--topless">
      <CTABanner {...cta} />
    </section>
  );
}

