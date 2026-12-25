import PageHero from '../layout/PageHero.jsx';
import SectionHeading from './SectionHeading.jsx';
import InfoBox from './InfoBox.jsx';
import FeatureCard from './FeatureCard.jsx';
import WarningCard from './WarningCard.jsx';
import StepList from './StepList.jsx';
import Accordion from './Accordion.jsx';
import HelpSection from './HelpSection.jsx';
import CTABanner from './CTABanner.jsx';
import SalaryCard from './SalaryCard.jsx';
import FeeCard from './FeeCard.jsx';
import Button from './Button.jsx';
import Icon from './Icon.jsx';

export default function ServicePage({ data }) {
  const {
    hero,
    intro,
    cards,
    process,
    detail,
    infoBoxes,
    warnings,
    salary,
    fees,
    faqs,
    help,
    cta,
  } = data;

  return (
    <>
      <PageHero {...hero} />

      {intro && (
        <section className="section">
          <div className="container split">
            <div className="split__content">
              <SectionHeading
                align="left"
                eyebrow={intro.eyebrow}
                title={intro.title}
                subtitle={intro.text}
              />
              {intro.paragraphs &&
                intro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {intro.callout && (
                <div className="callout" style={{ marginTop: 24 }}>
                  <Icon name="alert" size={20} />
                  <div>{intro.callout}</div>
                </div>
              )}
              {intro.button && (
                <div style={{ marginTop: 26 }}>
                  <Button to={intro.button.to} href={intro.button.href} arrow>
                    {intro.button.label}
                  </Button>
                </div>
              )}
            </div>

            <InfoBox
              icon={intro.icon || 'book-open'}
              variant={intro.variant || 'default'}
              title={intro.panelTitle}
              items={intro.checks || []}
              listTitle={intro.listTitle}
            />
          </div>
        </section>
      )}

      {cards && (
        <section className="section section--card">
          <div className="container">
            <SectionHeading
              eyebrow={cards.eyebrow}
              title={cards.heading}
              subtitle={cards.text}
            />
            <FeatureCard items={cards.items} columns={cards.columns || 3} />
          </div>
        </section>
      )}

      {process && (
        <section className="section">
          <div className="container">
            <StepList
              eyebrow={process.eyebrow}
              title={process.heading}
              subtitle={process.text}
              steps={process.steps}
            />
          </div>
        </section>
      )}

      {detail && (
        <section className="section section--card">
          <div className="container split">
            <div className="split__content">
              <SectionHeading
                align="left"
                eyebrow={detail.eyebrow}
                title={detail.title}
                subtitle={detail.text}
              />
              {detail.paragraphs &&
                detail.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <InfoBox
              icon={detail.icon || (detail.variant === 'info' ? 'info' : 'book-open')}
              variant={detail.variant || 'default'}
              title={detail.listTitle}
              items={detail.list || []}
            />
          </div>
        </section>
      )}

      {infoBoxes && infoBoxes.length > 0 && (
        <section className="section">
          <div className="container container--narrow">
            <div className="ui-demo-stack">
              {infoBoxes.map((box, index) => (
                <InfoBox key={box.title || index} {...box} />
              ))}
            </div>
          </div>
        </section>
      )}

      {warnings && (
        <section className="section section--card">
          <div className="container">
            <SectionHeading
              eyebrow={warnings.eyebrow}
              title={warnings.heading}
              subtitle={warnings.text}
            />
            <WarningCard items={warnings.items} columns={warnings.columns || 3} />
          </div>
        </section>
      )}

      {salary && (
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow={salary.eyebrow}
              title={salary.heading}
              subtitle={salary.text}
            />
            <SalaryCard items={salary.items} columns={salary.columns || 3} />
          </div>
        </section>
      )}

      {fees && (
        <section className="section section--card">
          <div className="container">
            <SectionHeading
              eyebrow={fees.eyebrow}
              title={fees.heading}
              subtitle={fees.text}
            />
            <FeeCard items={fees.items} columns={fees.columns || 2} />
          </div>
        </section>
      )}

      {faqs && (
        <section className="section">
          <div className="container container--narrow">
            <SectionHeading
              eyebrow={faqs.eyebrow}
              title={faqs.heading}
              subtitle={faqs.text}
            />
            <Accordion items={faqs.items} />
          </div>
        </section>
      )}

      {help && <HelpSection {...help} />}

      {cta && (
        <section className="section">
          <CTABanner {...cta} />
        </section>
      )}
    </>
  );
}
