import data from '../data/innovatorFounder.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox, { TintedPanel } from '../components/ui/InfoBox.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import StackCard from '../components/ui/StackCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function InnovatorFounder() {
  const { hero, intro, whatIs, criteria, endorsement, duration, path, cta, help, faqs } = data;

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
          <SectionHeading title={criteria.title} />
          <CheckCard items={criteria.items} columns={2} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <TintedPanel {...endorsement} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={duration.title} />
          <StackCard items={duration.items} columns={2} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <TintedPanel {...path} />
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
