import data from '../data/complianceReview.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import PlainChecklist from '../components/ui/PlainChecklist.jsx';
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

      <section className="section">
        <div className="container">
          <SectionHeading title={ukviChecks.title} />
          <CheckCard items={ukviChecks.items} columns={2} icon="check-circle" ignoreItemIcon className="ui-check-card--titles" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={duties.title} />
          <PlainChecklist items={duties.items} columns={2} bordered={false} />
        </div>
      </section>

      <section className="section section--slate">
        <div className="container">
          <SectionHeading title={consequences.title} subtitle={consequences.subtitle} />
          <CheckCard items={consequences.items} columns={2} icon="alert-triangle" ignoreItemIcon className="ui-check-card--iconrow ui-check-card--danger" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={covers.title} />
          <CheckCard items={covers.items} columns={2} icon="check-circle" className="ui-check-card--iconrow" />
        </div>
      </section>

      <section className="section section--tight">
        <CTABanner {...cta} />
      </section>

      <HelpSection {...help} />

      <section className="section section--slate">
        <div className="container container--narrow">
          <SectionHeading title={faqs.title} />
          <Accordion items={faqs.items} />
        </div>
      </section>
    </>
  );
}
