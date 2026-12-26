import data from '../../../data/visitVisa.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import PlainChecklist from '../../../components/ui/PlainChecklist.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function RefusalsSection(){ return <section className="section section--slate"><div className="container"><SectionHeading title={data.refusals.title} subtitle={data.refusals.subtitle} /><CheckCard items={data.refusals.items} columns={2} icon="alert-circle" ignoreItemIcon className="ui-check-card--iconrow ui-check-card--danger" /></div></section>; }
