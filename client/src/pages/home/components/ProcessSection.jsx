import home from '../../../data/home.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';

export default function ProcessSection() {
  const { process } = home;
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={process.eyebrow} title={process.heading} text={process.text} />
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
  );
}

