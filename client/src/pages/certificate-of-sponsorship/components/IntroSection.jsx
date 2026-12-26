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

export default function IntroSection(){ return <section className="section section--tight"><div className="container"><div className="ui-page-intro">{data.intro.paragraphs.map((p)=><p key={p}>{p}</p>)}</div></div></section>; }
