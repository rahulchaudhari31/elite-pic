import about from '../../../data/about.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import FeatureCard from '../../../components/ui/FeatureCard.jsx';
export default function AboutValuesSection(){ const { values } = about; return (<section className="section section--card"><div className="container"><SectionHeading eyebrow={values.eyebrow} title={values.title} subtitle={values.text} /><FeatureCard items={values.items} columns={3} /></div></section>); }
