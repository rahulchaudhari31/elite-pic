import data from '../../../data/partnerFamily.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import StackCard from '../../../components/ui/StackCard.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import PlainChecklist from '../../../components/ui/PlainChecklist.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function EligibilitySection(){ return <section className="section"><div className="container"><SectionHeading title={data.eligibility.title} /><CheckCard items={data.eligibility.items} columns={2} /></div></section>; }
