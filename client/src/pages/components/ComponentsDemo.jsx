import componentsDemo from '../../data/componentsDemo.js';
import PageHero from '../../components/layout/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import InfoBox from '../../components/ui/InfoBox.jsx';
import CheckCard from '../../components/ui/CheckCard.jsx';
import FeatureCard from '../../components/ui/FeatureCard.jsx';
import WarningCard from '../../components/ui/WarningCard.jsx';
import StepList from '../../components/ui/StepList.jsx';
import SalaryCard from '../../components/ui/SalaryCard.jsx';
import FeeCard from '../../components/ui/FeeCard.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import HelpSection from '../../components/ui/HelpSection.jsx';

export default function ComponentsDemo() {
  const {
    hero,
    heading,
    infoBoxes,
    checks,
    features,
    warnings,
    steps,
    salary,
    fees,
    faqs,
    cta,
    help,
  } = componentsDemo;

  return (
    <>
      <PageHero {...hero} />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={heading.eyebrow}
            title={heading.title}
            subtitle={heading.subtitle}
          />
          <div className="ui-demo-stack">
            {infoBoxes.map((box, index) => (
              <InfoBox key={box.title || index} {...box} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading
            eyebrow={checks.eyebrow}
            title={checks.heading}
            subtitle={checks.text}
          />
          <CheckCard items={checks.items} columns={checks.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={features.eyebrow}
            title={features.heading}
            subtitle={features.text}
          />
          <FeatureCard items={features.items} columns={features.columns} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading
            eyebrow={warnings.eyebrow}
            title={warnings.heading}
            subtitle={warnings.text}
          />
          <WarningCard items={warnings.items} columns={warnings.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <StepList
            eyebrow={steps.eyebrow}
            title={steps.heading}
            subtitle={steps.text}
            steps={steps.steps}
          />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading
            eyebrow={salary.eyebrow}
            title={salary.heading}
            subtitle={salary.text}
          />
          <SalaryCard items={salary.items} columns={salary.columns} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={fees.eyebrow} title={fees.heading} subtitle={fees.text} />
          <FeeCard items={fees.items} columns={fees.columns} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container container--narrow">
          <SectionHeading eyebrow={faqs.eyebrow} title={faqs.heading} subtitle={faqs.text} />
          <Accordion items={faqs.items} />
        </div>
      </section>

      <section className="section">
        <CTABanner {...cta} />
      </section>

      <HelpSection {...help} />
    </>
  );
}
