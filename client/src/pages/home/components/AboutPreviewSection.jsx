import home from '../../../data/home.js';
import InfoBox from '../../../components/ui/InfoBox.jsx';

export default function AboutPreviewSection() {
  const { about } = home;
  return (
    <section className="section section--card">
      <div className="container">
        <InfoBox {...about} />
      </div>
    </section>
  );
}

