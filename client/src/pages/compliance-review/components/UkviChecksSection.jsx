import data from '../../../data/complianceReview.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import PlainChecklist from '../../../components/ui/PlainChecklist.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function UkviChecksSection(){ return <section className="section"><div className="container"><SectionHeading title={data.ukviChecks.title} /><CheckCard items={data.ukviChecks.items} columns={2} icon="check-circle" ignoreItemIcon className="ui-check-card--titles" /></div></section>; }
