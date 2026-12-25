import data from '../data/certificateOfSponsorship.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import CheckCard from '../components/ui/CheckCard.jsx';
import SalaryCard from '../components/ui/SalaryCard.jsx';
import WarningCard from '../components/ui/WarningCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import Accordion from '../components/ui/Accordion.jsx';

export default function CertificateOfSponsorship() {
  const { hero, intro, whatIs, assign, requirements, salary, timeframes, mistakes, cta, help, faqs } =
    data;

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

      <section className="section section--slate">
        <div className="container">
          <SectionHeading title={assign.title} />
          <FeatureCard items={assign.items} columns={assign.columns} icon="briefcase" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={requirements.title} />
          <CheckCard items={requirements.items} columns={requirements.columns} />
        </div>
      </section>

      <section className="section section--slate">
        <div className="container">
          <SectionHeading title={salary.title} />
          <SalaryCard items={salary.items} columns={salary.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={timeframes.title} />
          <FeatureCard items={timeframes.items} columns={timeframes.columns} icon="clock" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={mistakes.title} />
          <WarningCard items={mistakes.items} columns={mistakes.columns} />
        </div>
      </section>

      <section className="section">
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
