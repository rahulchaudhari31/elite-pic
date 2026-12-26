import ContactHeroSection from './components/HeroSection.jsx';
import ContactDetailsSection from './components/DetailsSection.jsx';
import ContactFormSection from './components/FormSection.jsx';
import ContactOfficesSection from './components/OfficesSection.jsx';
import ContactMapSection from './components/MapSection.jsx';
export default function Contact(){ return (<><ContactHeroSection /><section className="section"><div className="container contact-grid"><ContactDetailsSection /><ContactFormSection /></div></section><ContactOfficesSection /><ContactMapSection /></>); }
export { ContactHeroSection, ContactDetailsSection, ContactFormSection, ContactOfficesSection, ContactMapSection };
