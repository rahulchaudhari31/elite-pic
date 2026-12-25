import data from '../data/complianceConsultancy.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function ComplianceConsultancy() {
  const { hero, intro, services, who, why, cta, help, faqs } = data;

  return (
    <>
      <PageHero {...hero} />

      <section className="section section--tight">
        <div className="container">
          <div className="ui-page-intro">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <InfoBox {...services} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={who.title} />
          <CheckCard items={who.items} columns={who.columns} icon="building" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={why.title} />
          <FeatureCard items={why.items} columns={why.columns} />
        </div>
      </section>

      <section className="section section--card">
        <CTABanner {...cta} />
      </section>

      <HelpSection {...help} />

      <section className="section">
        <div className="container container--narrow">
          <SectionHeading title={faqs.title} />
          <Accordion items={faqs.items} />
        </div>
      </section>
    </>
  );
}
