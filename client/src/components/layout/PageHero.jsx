import { Link } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import IntroParagraph from '../ui/IntroParagraph.jsx';
import defaultHeroImage from '../../assets/hero-bg.svg';

export default function PageHero({ title, breadcrumb = [], image, subtitle }) {
  const crumbs =
    breadcrumb.length > 0
      ? breadcrumb
      : [
          { label: 'Home', to: '/' },
          { label: title },
        ];

  return (
    <>
      <section className="hero-banner-wrap">
        <div className="container">
          <div
            className="hero-banner"
            style={{ backgroundImage: `url(${image || defaultHeroImage})` }}
          >
            <div className="hero-banner__overlay" aria-hidden="true" />
            <div className="hero-banner__content">
              <h1 className="hero-banner__title">{title}</h1>
              <nav className="hero-banner__crumbs" aria-label="Breadcrumb">
                {crumbs.map((crumb, index) => {
                  const isLast = index === crumbs.length - 1;
                  return (
                    <span key={`${crumb.label}-${index}`} className="hero-banner__crumb">
                      {crumb.to && !isLast ? (
                        <Link to={crumb.to}>{crumb.label}</Link>
                      ) : (
                        <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                      )}
                      {!isLast && <Icon name="chevron-right" size={13} />}
                    </span>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </section>
      {subtitle && <IntroParagraph text={subtitle} />}
    </>
  );
}
