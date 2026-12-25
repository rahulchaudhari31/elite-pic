import data from '../data/visitVisa.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import PlainChecklist from '../components/ui/PlainChecklist.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function VisitVisa() {
  const { hero, intro, canDo, cannotDo, requirements, duration, documents, refusals, cta, help, faqs } = data;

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
          <SectionHeading title={canDo.title} />
          <CheckCard items={canDo.items} columns={2} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={cannotDo.title} />
          <CheckCard items={cannotDo.items} columns={2} icon="x" ignoreItemIcon className="ui-check-card--iconrow ui-check-card--danger" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={requirements.title} subtitle={requirements.subtitle} />
          <PlainChecklist items={requirements.items} columns={2} bordered={false} />
        </div>
      </section>

      <section className="section section--slate">
        <div className="container">
          <SectionHeading title={duration.title} />
          <CheckCard items={duration.items} columns={2} className="ui-check-card--iconrow" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={documents.title} />
          <CheckCard items={documents.items} columns={2} icon="file-text" ignoreItemIcon className="ui-check-card--iconrow" />
        </div>
      </section>

      <section className="section section--slate">
        <div className="container">
          <SectionHeading title={refusals.title} subtitle={refusals.subtitle} />
          <CheckCard items={refusals.items} columns={2} icon="alert-circle" ignoreItemIcon className="ui-check-card--iconrow ui-check-card--danger" />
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
