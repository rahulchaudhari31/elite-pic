import faq from '../data/faq.js';
import PageHero from '../components/layout/PageHero.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';

export default function FAQ() {
  const { hero, aside, groups, cta } = faq;

  return (
    <>
      <PageHero {...hero} />

      <section className="section">
        <div className="container faq-layout">
          <aside className="faq-aside">
            <div className="faq-aside__card">
              <h3>{aside.title}</h3>
              <p style={{ marginBottom: 22 }}>{aside.text}</p>
              <ul className="check-list check-list--light" style={{ marginBottom: 26 }}>
                {aside.checks.map((item) => (
                  <li key={item} className="check-list__item">
                    <span className="check-bullet check-bullet--light" aria-hidden="true">
                      <Icon name="check" size={12} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button to={aside.button.to} variant="light" arrow>
                {aside.button.label}
              </Button>
            </div>
          </aside>

          <div>
            {groups.map((group) => (
              <div key={group.title} className="faq-group">
                <h2 className="faq-group__title">
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Icon name={group.icon} size={18} />
                  </span>
                  {group.title}
                </h2>
                <Accordion items={group.items} defaultOpen={-1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--topless">
        <CTABanner {...cta} />
      </section>
    </>
  );
}
