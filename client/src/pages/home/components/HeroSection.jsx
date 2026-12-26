import home from '../../../data/home.js';
import Button from '../../../components/ui/Button.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import heroIllustration from '../../../assets/hero-illustration.svg';

export default function HomeHeroSection() {
  const { hero } = home;
  return (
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
  );
}

