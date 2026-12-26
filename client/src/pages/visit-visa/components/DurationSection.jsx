import data from '../../../data/visitVisa.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import PlainChecklist from '../../../components/ui/PlainChecklist.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function DurationSection(){ return <section className="section section--slate"><div className="container"><SectionHeading title={data.duration.title} /><CheckCard items={data.duration.items} columns={2} className="ui-check-card--iconrow" /></div></section>; }
