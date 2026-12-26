import { Link } from 'react-router-dom';
import PageHero from '../../components/layout/PageHero.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import Icon from '../../components/ui/Icon.jsx';
import componentCatalog from '../../data/componentDemos.js';

export default function ComponentsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Design system"
        title="Component pages"
        subtitle="Every UI component has its own page with a live preview and usage details."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Components' }]}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Library"
            title="All components"
            subtitle="Browse the building blocks used across the ElitePic website."
          />
          <div className="card-grid card-grid--3">
            {componentCatalog.map((c) => (
              <Link key={c.slug} to={`/components/${c.slug}`} className="feature-card feature-card--link">
                <span className="feature-card__icon" aria-hidden="true">
                  <Icon name="document" size={22} />
                </span>
                <h3 className="feature-card__title">{c.name}</h3>
                <p className="feature-card__text">{c.description}</p>
                <span className="link-arrow feature-card__link">
                  View component
                  <Icon name="arrow-right" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner
          eyebrow="See it in context"
          title="Components power every service page"
          text="Explore the live service pages to see these components working together."
          primary={{ label: 'View services', to: '/immigration/british-citizenship' }}
          secondary={{ label: 'Contact us', to: '/contact', variant: 'outline-light' }}
        />
      </section>
    </>
  );
}
