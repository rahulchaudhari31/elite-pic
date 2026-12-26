import about from '../../../data/about.js';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import Button from '../../../components/ui/Button.jsx';
export default function AboutIntroSection(){ const { intro } = about; return (
  <section className="section"><div className="container split"><div className="split__content"><SectionHeading align="left" eyebrow={intro.eyebrow} title={intro.title} />{intro.paragraphs.map((p)=>(<p key={p}>{p}</p>))}<div style={{marginTop:26}}><Button to="/contact" arrow>Book a consultation</Button></div></div><div className="stat-panel">{intro.stats.map((stat)=>(<div key={stat.label} className="stat-panel__item"><div className="stat-panel__value">{stat.value}</div><div className="stat-panel__label">{stat.label}</div></div>))}</div></div></section>
); }
