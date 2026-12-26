import home from '../../../data/home.js';
import Button from '../../../components/ui/Button.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import Icon from '../../../components/ui/Icon.jsx';

export default function WhySection() {
  const { why } = home;
  return (
    <section className="section">
      <div className="container split">
        <div className="split__content">
          <SectionHeading align="left" eyebrow={why.eyebrow} title={why.heading} text={why.text} />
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
  );
}

