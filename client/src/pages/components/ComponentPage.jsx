import { Link, useParams } from 'react-router-dom';
import PageHero from '../../components/layout/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import CheckCard from '../../components/ui/CheckCard.jsx';
import FeatureCard from '../../components/ui/FeatureCard.jsx';
import FeeCard from '../../components/ui/FeeCard.jsx';
import HelpSection from '../../components/ui/HelpSection.jsx';
import InfoBox from '../../components/ui/InfoBox.jsx';
import InfoCard from '../../components/ui/InfoCard.jsx';
import IntroParagraph from '../../components/ui/IntroParagraph.jsx';
import PlainChecklist from '../../components/ui/PlainChecklist.jsx';
import SalaryCard from '../../components/ui/SalaryCard.jsx';
import ServicePage from '../../components/ui/ServicePage.jsx';
import StackCard from '../../components/ui/StackCard.jsx';
import StepList from '../../components/ui/StepList.jsx';
import TextCard from '../../components/ui/TextCard.jsx';
import WarningCard from '../../components/ui/WarningCard.jsx';
import componentCatalog, { demoProps } from '../../data/componentDemos.js';
import serviceDemo from '../../data/innovatorFounder.js';

const RENDERERS = {
  'section-heading': (p) => <SectionHeading {...p} />,
  'info-box': (p) => <InfoBox {...p} />,
  'check-card': (p) => <CheckCard {...p} />,
  'feature-card': (p) => <FeatureCard {...p} />,
  'warning-card': (p) => <WarningCard {...p} />,
  'step-list': (p) => <StepList {...p} />,
  'salary-card': (p) => <SalaryCard {...p} />,
  'fee-card': (p) => <FeeCard {...p} />,
  'accordion': (p) => <div className="container container--narrow"><Accordion {...p} /></div>,
  'cta-banner': (p) => <CTABanner {...p} />,
  'help-section': (p) => <HelpSection {...p} />,
  'button': (p) => (
    <div className="container" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button {...p} />
      <Button to="/contact" variant="outline">Outline</Button>
      <Button to="/contact" variant="light" style={{ background: 'var(--navy)' }}>Light (on dark)</Button>
    </div>
  ),
  'icon': (p) => (
    <div className="container" style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center', color: 'var(--blue)' }}>
      <Icon {...p} />
      <Icon name="passport" size={28} />
      <Icon name="document" size={28} />
      <Icon name="users" size={28} />
      <Icon name="clock" size={28} />
    </div>
  ),
  'intro-paragraph': (p) => <IntroParagraph {...p} />,
  'plain-checklist': (p) => <div className="container"><PlainChecklist {...p} /></div>,
  'stack-card': (p) => <div className="container"><StackCard {...p} /></div>,
  'text-card': (p) => <div className="container"><TextCard {...p} /></div>,
  'info-card': (p) => <div className="container" style={{ maxWidth: 420 }}><InfoCard {...p} /></div>,
  'service-page': () => <ServicePage data={serviceDemo} />,
};

export default function ComponentPage() {
  const { slug } = useParams();
  const entry = componentCatalog.find((c) => c.slug === slug);
  const index = componentCatalog.findIndex((c) => c.slug === slug);
  const prev = index > 0 ? componentCatalog[index - 1] : null;
  const next = index >= 0 && index < componentCatalog.length - 1 ? componentCatalog[index + 1] : null;

  if (!entry) {
    return (
      <>
        <PageHero
          eyebrow="Components"
          title="Component not found"
          subtitle="This component page does not exist."
          breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Components', to: '/components' }, { label: 'Not found' }]}
        />
        <section className="section">
          <div className="container text-center">
            <Button to="/components" arrow>Back to components</Button>
          </div>
        </section>
      </>
    );
  }

  const render = RENDERERS[slug];
  const props = demoProps[slug];

  return (
    <>
      <PageHero
        eyebrow="Component"
        title={entry.name}
        subtitle={entry.description}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Components', to: '/components' }, { label: entry.name }]}
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Preview" title={`${entry.name} preview`} subtitle="Live example of this component using representative content." />
        </div>
        <div className="component-preview">
          {render ? render(props) : <div className="container"><p className="muted">No preview available.</p></div>}
        </div>
      </section>

      <section className="section section--card">
        <div className="container container--narrow">
          <SectionHeading eyebrow="Usage" title="How it's used" subtitle="This component is used across ElitePic pages to keep the UI consistent and content-driven." align="left" />
          <div className="panel">
            <ul className="check-list">
              <li className="check-list__item"><span className="check-bullet" aria-hidden="true"><Icon name="check" size={12} /></span><span><strong>Component:</strong> <code>{entry.name}</code></span></li>
              <li className="check-list__item"><span className="check-bullet" aria-hidden="true"><Icon name="check" size={12} /></span><span><strong>Slug:</strong> <code>/components/{entry.slug}</code></span></li>
              <li className="check-list__item"><span className="check-bullet" aria-hidden="true"><Icon name="check" size={12} /></span><span><strong>Source:</strong> <code>client/src/components/ui/{entry.name}.jsx</code></span></li>
            </ul>
          </div>
          <div className="article-actions" style={{ marginTop: 24 }}>
            {prev ? <Link to={`/components/${prev.slug}`} className="link-arrow"><Icon name="arrow-right" size={16} style={{ transform: 'rotate(180deg)' }} />{prev.name}</Link> : <span />}
            <Link to="/components" className="btn btn--outline">All components</Link>
            {next ? <Link to={`/components/${next.slug}`} className="link-arrow">{next.name}<Icon name="arrow-right" size={16} /></Link> : <span />}
          </div>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner eyebrow="Need this in a real page?" title="Built for real immigration content" text="These components power the ElitePic service pages and can be composed into new pages quickly." primary={{ label: 'Book a consultation', to: '/contact' }} secondary={{ label: 'See all components', to: '/components', variant: 'outline-light' }} />
      </section>
    </>
  );
}
