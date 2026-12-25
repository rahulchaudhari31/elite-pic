import { Link } from 'react-router-dom';
import about from '../data/about.js';
import PageHero from '../components/layout/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';

export default function About() {
  const { hero, intro, values, team, commitments, cta } = about;

  return (
    <>
      <PageHero {...hero} />

      <section className="section">
        <div className="container split">
          <div className="split__content">
            <SectionHeading align="left" eyebrow={intro.eyebrow} title={intro.title} />
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div style={{ marginTop: 26 }}>
              <Button to="/contact" arrow>
                Book a consultation
              </Button>
            </div>
          </div>
          <div className="stat-panel">
            {intro.stats.map((stat) => (
              <div key={stat.label} className="stat-panel__item">
                <div className="stat-panel__value">{stat.value}</div>
                <div className="stat-panel__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--card">
        <div className="container">
          <SectionHeading eyebrow={values.eyebrow} title={values.title} subtitle={values.text} />
          <FeatureCard items={values.items} columns={3} />
        </div>
      </section>

      <section className="section" id="team">
        <div className="container">
          <SectionHeading eyebrow={team.eyebrow} title={team.title} text={team.text} />
          <div className="card-grid">
            {team.members.map((member) => (
              <div key={member.name} className="team-card">
                <span className="team-card__avatar">{member.initials}</span>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--card">
        <div className="container split">
          <div className="split__content">
            <SectionHeading
              align="left"
              eyebrow={commitments.eyebrow}
              title={commitments.title}
            />
            <ul className="check-list">
              {commitments.items.map((item) => (
                <li key={item} className="check-list__item">
                  <span className="check-bullet" aria-hidden="true">
                    <Icon name="check" size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel panel--white">
            <span className="icon-badge icon-badge--orange" aria-hidden="true">
              <Icon name="shield-check" size={24} />
            </span>
            <h3 style={{ marginTop: 18 }}>Regulated advice you can rely on</h3>
            <p>
              ElitePic is regulated by the Immigration Advice Authority (IAA). That means our
              advice meets recognised professional standards, and you have clear routes if you are
              ever unhappy with our service.
            </p>
            <Link to="/faq" className="link-arrow">
              Read our FAQs
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner {...cta} />
      </section>
    </>
  );
}
