import home from '../../../data/home.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';
import Button from '../../../components/ui/Button.jsx';

export default function FaqPreviewSection() {
  const { faqs } = home;
  return (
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
  );
}

