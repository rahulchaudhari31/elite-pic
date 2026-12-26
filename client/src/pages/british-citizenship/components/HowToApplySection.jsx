import data from '../../../data/britishCitizenship.js';
import PageHero from '../../../components/layout/PageHero.jsx';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import InfoBox from '../../../components/ui/InfoBox.jsx';
import CheckCard from '../../../components/ui/CheckCard.jsx';
import StepList from '../../../components/ui/StepList.jsx';
import CTABanner from '../../../components/ui/CTABanner.jsx';
import HelpSection from '../../../components/ui/HelpSection.jsx';
import Accordion from '../../../components/ui/Accordion.jsx';

export default function HowToApplySection(){ return <section className="section"><div className="container"><StepList title={data.howToApply.title} subtitle={data.howToApply.subtitle} steps={data.howToApply.steps} /></div></section>; }
