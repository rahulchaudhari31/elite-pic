import home from '../../../data/home.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import FeatureCard from '../../../components/ui/FeatureCard.jsx';

export default function ServicesSection() {
  const { services } = home;
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading eyebrow={services.eyebrow} title={services.heading} text={services.text} />
        <FeatureCard items={services.items} columns={3} actionLabel={services.actionLabel} />
      </div>
    </section>
  );
}

