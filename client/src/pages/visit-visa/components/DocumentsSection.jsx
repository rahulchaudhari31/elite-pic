import data from '../../../data/visitVisa.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import PlainChecklist from '../../../components/ui/PlainChecklist.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function DocumentsSection(){ return <section className="section"><div className="container"><SectionHeading title={data.documents.title} /><CheckCard items={data.documents.items} columns={2} icon="file-text" ignoreItemIcon className="ui-check-card--iconrow" /></div></section>; }
