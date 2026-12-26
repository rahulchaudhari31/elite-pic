import { Link } from 'react-router-dom';
import PageHero from '../../components/layout/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import Icon from '../../components/ui/Icon.jsx';
import pageComponentMap from '../../data/pageComponentMap.js';

export default function PageComponentsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Pages"
        title="Page component pages"
        subtitle="Every site page has its own component page showing which components it uses."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Page components' }]}
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="All pages" title="Components by page" subtitle="Pick a page to see its component breakdown and jump to each component's own page." />
          <div className="card-grid card-grid--3">
            {pageComponentMap.map((p) => (
              <Link key={p.slug} to={`/page-components/${p.slug}`} className="feature-card feature-card--link">
                <span className="feature-card__icon" aria-hidden="true"><Icon name="document" size={22} /></span>
                <h3 className="feature-card__title">{p.name}</h3>
                <p className="feature-card__text">{p.description}</p>
                <p className="feature-card__text" style={{ marginTop: 8 }}><strong>{p.components.length}</strong> components</p>
                <span className="link-arrow feature-card__link">View components<Icon name="arrow-right" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner eyebrow="UI library" title="See every component page" text="Each UI component also has its own dedicated preview page." primary={{ label: 'Browse components', to: '/components' }} secondary={{ label: 'Go home', to: '/', variant: 'outline-light' }} />
      </section>
    </>
  );
}
