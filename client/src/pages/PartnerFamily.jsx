import data from '../data/partnerFamily.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import StackCard from '../components/ui/StackCard.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import PlainChecklist from '../components/ui/PlainChecklist.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function PartnerFamily() {
  const { hero, intro, types, eligibility, financial, route, refusals, cta, help, faqs } = data;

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
          <SectionHeading title={types.title} />
          <StackCard items={types.items} columns={2} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={eligibility.title} />
          <CheckCard items={eligibility.items} columns={2} />
        </div>
      </section>

      <section className="section section--slate">
        <div className="container">
          <InfoBox {...financial} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={route.title} />
          <PlainChecklist steps={route.steps} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={refusals.title} />
          <CheckCard items={refusals.items} columns={2} icon="check-circle" ignoreItemIcon className="ui-check-card--titles" />
        </div>
      </section>

      <section className="section section--tight">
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
