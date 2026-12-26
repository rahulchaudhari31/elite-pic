import data from '../../../data/complianceReview.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import PlainChecklist from '../../../components/ui/PlainChecklist.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function ConsequencesSection(){ return <section className="section section--slate"><div className="container"><SectionHeading title={data.consequences.title} subtitle={data.consequences.subtitle} /><CheckCard items={data.consequences.items} columns={2} icon="alert-triangle" ignoreItemIcon className="ui-check-card--iconrow ui-check-card--danger" /></div></section>; }
