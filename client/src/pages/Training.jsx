import data from '../data/training.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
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

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={attend.title} />
          <FeatureCard items={attend.items} columns={attend.columns} icon="users" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={courses.title} />
          <FeatureCard items={courses.items} columns={courses.columns} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={formats.title} />
          <FeatureCard items={formats.items} columns={formats.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={outcomes.title} />
          <CheckCard items={outcomes.items} columns={outcomes.columns} icon="award" />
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
