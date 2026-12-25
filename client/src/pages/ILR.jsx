import data from '../data/ilr.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function ILR() {
  const {
    hero,
    intro,
    whatIs,
    routes,
    eligibility,
    absence,
    feeCta,
    afterIlr,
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
          <InfoBox {...whatIs} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={routes.title} />
          <FeatureCard items={routes.items} columns={routes.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={eligibility.title} />
          <CheckCard items={eligibility.items} columns={2} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <InfoBox {...absence} />
        </div>
      </section>

      <section className="section">
        <CTABanner {...feeCta} />
      </section>

      <section className="section">
        <div className="container">
          <InfoBox {...afterIlr} />
        </div>
      </section>

      <HelpSection {...help} />

      <section className="section">
        <div className="container container--narrow">
          <SectionHeading title={faqs.title} subtitle={faqs.subtitle} />
          <Accordion items={faqs.items} />
        </div>
      </section>
    </>
  );
}
