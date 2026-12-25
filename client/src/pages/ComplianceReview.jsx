import data from '../data/complianceReview.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import WarningCard from '../components/ui/WarningCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function ComplianceReview() {
  const { hero, intro, whatIs, ukviChecks, duties, consequences, covers, cta, help, faqs } = data;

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
          <InfoBox {...whatIs} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={ukviChecks.title} />
          <FeatureCard items={ukviChecks.items} columns={ukviChecks.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={duties.title} />
          <CheckCard items={duties.items} columns={duties.columns} icon="clipboard" />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={consequences.title} subtitle={consequences.subtitle} />
          <WarningCard items={consequences.items} columns={consequences.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={covers.title} />
          <CheckCard items={covers.items} columns={covers.columns} icon="search" />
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
