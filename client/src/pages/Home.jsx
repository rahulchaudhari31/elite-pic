import home from '../data/home.js';
import Button from '../components/ui/Button.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoBox from '../components/ui/InfoBox.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import HelpSection from '../components/ui/HelpSection.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import Icon from '../components/ui/Icon.jsx';
import heroIllustration from '../assets/hero-illustration.svg';

export default function Home() {
  const { hero, trust, services, about, why, process, help, testimonials, faqs, cta } = home;

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="fade-up">
            <span className="home-hero__eyebrow">
              <span className="check-bullet" aria-hidden="true">
                <Icon name="check" size={12} />
              </span>
              {hero.eyebrow}
            </span>
            <h1 className="home-hero__title">
              {hero.title}
              <br />
              <span>{hero.titleAccent}</span>
            </h1>
            <p className="home-hero__text">{hero.text}</p>
            <div className="home-hero__actions">
              <Button to={hero.primary.to} variant="light" arrow>
                {hero.primary.label}
              </Button>
              <Button href={hero.secondary.href} variant="outline-light">
                {hero.secondary.label}
              </Button>
            </div>
            <div className="home-hero__stats">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="stat">
                  <div className="stat__value">{stat.value}</div>
                  <div className="stat__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="home-hero__visual fade-up">
            <div className="home-hero__photo">
              <img src={heroIllustration} alt="UK immigration documents and approval illustration" />
            </div>
            <div className="hero-float hero-float--top">
              <span className="icon-badge" aria-hidden="true">
                <Icon name="shield-check" size={18} />
              </span>
              <span>
                <span className="hero-float__title">{hero.floats.top.title}</span>
                <span className="hero-float__sub">{hero.floats.top.sub}</span>
              </span>
            </div>
            <div className="hero-float hero-float--bottom">
              <span className="hero-float__ring">{hero.floats.bottom.value}</span>
              <span>
                <span className="hero-float__title">{hero.floats.bottom.title}</span>
                <span className="hero-float__sub">{hero.floats.bottom.sub}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="container trust-strip__inner">
          <span className="trust-strip__label">{trust.label}</span>
          <div className="trust-strip__items">
            {trust.items.map((item) => (
              <span key={item.text} className="trust-item">
                <Icon name={item.icon} size={18} />
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="section" id="services">
        <div className="container">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.heading}
            text={services.text}
          />
          <FeatureCard items={services.items} columns={3} actionLabel={services.actionLabel} />
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <InfoBox {...about} />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split__content">
            <SectionHeading
              align="left"
              eyebrow={why.eyebrow}
              title={why.heading}
              text={why.text}
            />
            {why.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="check-list" style={{ marginTop: 24 }}>
              {why.checks.map((item) => (
                <li key={item} className="check-list__item">
                  <span className="check-bullet" aria-hidden="true">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="stat-panel">
              {why.stats.map((stat) => (
                <div key={stat.label} className="stat-panel__item">
                  <div className="stat-panel__value">{stat.value}</div>
                  <div className="stat-panel__label">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="panel panel--navy" style={{ marginTop: 24 }}>
              <h3 className="panel__title">{why.panel.title}</h3>
              <p style={{ marginBottom: 20 }}>{why.panel.text}</p>
              <Button to={why.panel.button.to} variant="light" arrow>
                {why.panel.button.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={process.eyebrow}
            title={process.heading}
            text={process.text}
          />
          <div className="steps">
            {process.steps.map((step, index) => (
              <div key={step.title} className="step">
                <span className="step__num">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HelpSection {...help} />

      <section className="section section--card">
        <div className="container">
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            title={testimonials.heading}
            text={testimonials.text}
          />
          <div className="card-grid">
            {testimonials.items.map((item) => (
              <div key={item.name} className="quote">
                <div className="quote__stars" aria-label="Five star review">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon key={star} name="star" size={16} />
                  ))}
                </div>
                <p className="quote__text">“{item.quote}”</p>
                <div className="quote__author">
                  <span className="quote__avatar">{item.initials}</span>
                  <span>
                    <span className="quote__name">{item.name}</span>
                    <span className="quote__role" style={{ display: 'block' }}>
                      {item.role}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <SectionHeading eyebrow={faqs.eyebrow} title={faqs.heading} text={faqs.text} />
          <Accordion items={faqs.items} />
          <div className="text-center" style={{ marginTop: 32 }}>
            <Button to="/faq" variant="outline" arrow>
              {faqs.viewAllLabel}
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner {...cta} />
      </section>
    </>
  );
}
