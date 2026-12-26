import { Link, useParams } from 'react-router-dom';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import pageComponentMap from '../../data/pageComponentMap.js';
import componentCatalog from '../../data/componentDemos.js';

import Home from '../home/index.jsx';
import About from '../about/index.jsx';
import BritishCitizenship from '../british-citizenship/index.jsx';
import ILR from '../ilr/index.jsx';
import InnovatorFounder from '../innovator-founder/index.jsx';
import PartnerFamily from '../partner-family/index.jsx';
import VisitVisa from '../visit-visa/index.jsx';
import CertificateOfSponsorship from '../certificate-of-sponsorship/index.jsx';
import ComplianceConsultancy from '../compliance-consultancy/index.jsx';
import ComplianceReview from '../compliance-review/index.jsx';
import Training from '../training/index.jsx';
import Blog from '../blog/index.jsx';
import BlogPost from '../blog-post/index.jsx';
import FAQ from '../faq/index.jsx';
import Contact from '../contact/index.jsx';
import ComponentsDemo from './ComponentsDemo.jsx';
import NotFound from '../not-found/index.jsx';

const PAGE_COMPONENTS = {
  home: Home,
  about: About,
  'british-citizenship': BritishCitizenship,
  ilr: ILR,
  'innovator-founder': InnovatorFounder,
  'partner-family': PartnerFamily,
  'visit-visa': VisitVisa,
  'certificate-of-sponsorship': CertificateOfSponsorship,
  'compliance-consultancy': ComplianceConsultancy,
  'compliance-review': ComplianceReview,
  training: Training,
  blog: Blog,
  'blog-post': () => <BlogPost slug="citizenship-absences" />,
  faq: FAQ,
  contact: Contact,
  'components-demo': ComponentsDemo,
  'not-found': NotFound,
};

const slugFor = (name) => {
  const base = name.replace(/ \/.*$/, '').trim();
  const found = componentCatalog.find((c) => c.name.toLowerCase() === base.toLowerCase());
  return found ? found.slug : null;
};

export default function PageComponentsPage() {
  const { pageSlug } = useParams();
  const entry = pageComponentMap.find((p) => p.slug === pageSlug);
  const index = pageComponentMap.findIndex((p) => p.slug === pageSlug);
  const prev = index > 0 ? pageComponentMap[index - 1] : null;
  const next = index >= 0 && index < pageComponentMap.length - 1 ? pageComponentMap[index + 1] : null;
  const PageComp = entry ? PAGE_COMPONENTS[entry.slug] : null;

  if (!entry) {
    return (
      <section className="section">
        <div className="container text-center">
          <h1>Page not found</h1>
          <p className="muted">This page components listing does not exist.</p>
          <div style={{ marginTop: 20 }}><Button to="/page-components" arrow>Back to page components</Button></div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section section--card" style={{ paddingBottom: 24 }}>
        <div className="container">
          <nav className="hero-banner__crumbs" aria-label="Breadcrumb" style={{ marginBottom: 14, color: 'var(--muted)' }}>
            <span className="hero-banner__crumb"><Link to="/">Home</Link><Icon name="chevron-right" size={13} /></span>
            <span className="hero-banner__crumb"><Link to="/page-components">Page components</Link><Icon name="chevron-right" size={13} /></span>
            <span className="hero-banner__crumb"><span aria-current="page">{entry.name}</span></span>
          </nav>
          <SectionHeading align="left" eyebrow="Page component page" title={`${entry.name} — Components & Sessions`} subtitle={entry.description} />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: -8 }}>
            <Link to={entry.path} className="btn btn--primary">Open live page</Link>
            <Link to="/page-components" className="btn btn--outline">All page components</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <SectionHeading eyebrow="All components / sessions" title="Components used in this page" subtitle="Every component/session used to build this page. Click a component to view its own component page." />
          <div className="card-grid card-grid--3">
            {entry.components.map((c) => {
              const compSlug = slugFor(c.name);
              const inner = (
                <>
                  <span className="feature-card__icon" aria-hidden="true"><Icon name="check-circle" size={22} /></span>
                  <h3 className="feature-card__title">{c.name}</h3>
                  <p className="feature-card__text">{c.note}</p>
                  <span className="link-arrow feature-card__link">{compSlug ? 'View component page' : 'Used in this page'}<Icon name="arrow-right" size={16} /></span>
                </>
              );
              return compSlug ? (
                <Link key={c.name} to={`/components/${compSlug}`} className="feature-card feature-card--link">{inner}</Link>
              ) : (
                <div key={c.name} className="feature-card">{inner}</div>
              );
            })}
          </div>
          <div className="article-actions" style={{ marginTop: 28 }}>
            {prev ? <Link to={`/page-components/${prev.slug}`} className="link-arrow"><Icon name="arrow-right" size={16} style={{ transform: 'rotate(180deg)' }} />{prev.name}</Link> : <span />}
            {next ? <Link to={`/page-components/${next.slug}`} className="link-arrow">{next.name}<Icon name="arrow-right" size={16} /></Link> : <span />}
          </div>
        </div>
      </section>

      <div className="page-components-preview">
        <div className="container" style={{ paddingTop: 24, paddingBottom: 0 }}>
          <div className="ui-eyebrow" style={{ marginBottom: 8 }}>Full page (all sessions)</div>
          <h2 className="ui-heading__title" style={{ marginBottom: 0 }}>Live page preview</h2>
        </div>
        {PageComp ? <PageComp /> : <div className="container section"><p className="muted">Preview not available.</p></div>}
      </div>

      <section className="section section--topless">
        <CTABanner eyebrow="Need help?" title="Talk to a regulated adviser" text="Get clear, honest advice about your UK immigration options." primary={{ label: 'Book a consultation', to: '/contact' }} secondary={{ label: 'Browse all components', to: '/components', variant: 'outline-light' }} />
      </section>
    </>
  );
}

