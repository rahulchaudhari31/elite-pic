import data from '../data/britishCitizenship.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import StepList from '../components/ui/StepList.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function BritishCitizenship() {
  const { hero, intro, whatIs, eligibility, feeCta, howToApply, documents, help, faqs } = data;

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
          <SectionHeading title={eligibility.title} subtitle={eligibility.subtitle} />
          <CheckCard items={eligibility.items} columns={2} />
        </div>
      </section>

      <section className="section">
        <CTABanner {...feeCta} />
      </section>

      <section className="section">
        <div className="container">
          <StepList
            title={howToApply.title}
            subtitle={howToApply.subtitle}
            steps={howToApply.steps}
          />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading title={documents.title} subtitle={documents.subtitle} />
          <CheckCard items={documents.items} columns={2} icon="file-check" />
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
