import data from '../data/training.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import StackCard from '../components/ui/StackCard.jsx';
import TextCard from '../components/ui/TextCard.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function Training() {
  const { hero, intro, whyTraining, attend, courses, formats, outcomes, cta, help, faqs } = data;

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
          <InfoBox {...whyTraining} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading title={attend.title} />
          <StackCard items={attend.items} columns={2} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={courses.title} />
          <StackCard items={courses.items} columns={2} listBullet="dot" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={formats.title} />
          <TextCard items={formats.items} columns={2} />
        </div>
      </section>

      <section className="section section--slate">
        <div className="container">
          <SectionHeading title={outcomes.title} />
          <CheckCard items={outcomes.items} columns={2} className="ui-check-card--small" />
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
