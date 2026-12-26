import data from '../../../data/training.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import StackCard from '../../../components/ui/StackCard.jsx';
import TextCard from '../../../components/ui/TextCard.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function OutcomesSection(){ return <section className="section section--slate"><div className="container"><SectionHeading title={data.outcomes.title} /><CheckCard items={data.outcomes.items} columns={2} className="ui-check-card--small" /></div></section>; }
