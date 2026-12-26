import contact from '../../../data/contact.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
export default function ContactMapSection(){ const { map } = contact; return (<section className="section"><div className="container"><SectionHeading eyebrow={map.eyebrow} title={map.title} text={map.text} /><div className="contact-map"><iframe src={map.src} title={map.label} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></section>); }
