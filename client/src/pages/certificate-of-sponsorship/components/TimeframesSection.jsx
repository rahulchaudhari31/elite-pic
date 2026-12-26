import data from '../../../data/certificateOfSponsorship.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import FeatureCard from '../../../components/ui/FeatureCard.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import SalaryCard from '../../../components/ui/SalaryCard.jsx';
import WarningCard from '../../../components/ui/WarningCard.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function TimeframesSection(){ return <section className="section"><div className="container"><SectionHeading title={data.timeframes.title} /><FeatureCard items={data.timeframes.items} columns={data.timeframes.columns} icon="clock" /></div></section>; }
