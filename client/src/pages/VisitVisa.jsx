import data from '../data/visitVisa.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import WarningCard from '../components/ui/WarningCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function VisitVisa() {
  const {
    hero,
    intro,
    canDo,
    cannotDo,
    requirements,
    duration,
    documents,
    refusals,
    cta,
    help,
    faqs,
  } = data;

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
          <CheckCard items={canDo.items} columns={canDo.columns} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={cannotDo.title} />
          <CheckCard
            items={cannotDo.items}
            columns={cannotDo.columns}
            icon="x"
            className="ui-cannot-grid"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={requirements.title} subtitle={requirements.subtitle} />
          <CheckCard items={requirements.items} columns={requirements.columns} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={duration.title} />
          <FeatureCard items={duration.items} columns={duration.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={documents.title} />
          <CheckCard items={documents.items} columns={documents.columns} icon="document" />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={refusals.title} subtitle={refusals.subtitle} />
          <WarningCard items={refusals.items} columns={refusals.columns} />
        </div>
      </section>

      <section className="section">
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
