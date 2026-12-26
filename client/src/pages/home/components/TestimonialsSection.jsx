import home from '../../../data/home.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import Icon from '../../../components/ui/Icon.jsx';

export default function TestimonialsSection() {
  const { testimonials } = home;
  return (
    <section className="section section--card">
      <div className="container">
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.heading} text={testimonials.text} />
        <div className="card-grid">
          {testimonials.items.map((item) => (
            <div key={item.name} className="quote">
              <div className="quote__stars" aria-label="Five star review">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Icon key={star} name="star" size={16} />
                ))}
              </div>
              <p className="quote__text">"{item.quote}"</p>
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
  );
}

