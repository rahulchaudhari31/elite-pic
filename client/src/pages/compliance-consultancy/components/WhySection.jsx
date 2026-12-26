import data from '../../../data/complianceConsultancy.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function WhySection(){ return <section className="section"><div className="container"><SectionHeading title={data.why.title} /><CheckCard items={data.why.items} columns={2} className="ui-check-card--plain" /></div></section>; }
