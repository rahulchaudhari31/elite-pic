import { Link } from 'react-router-dom';
import SectionHeading from '../../../components/ui/SectionHeading.jsx';
import Icon from '../../../components/ui/Icon.jsx';
export default function BlogPostRelatedSection({ related }) {
  return (<section className="section section--card"><div className="container"><SectionHeading eyebrow="More insights" title="Continue reading" text="More practical guidance from the ElitePic team." /><div className="post-grid post-grid--2">{related.map((item)=>(<Link key={item.slug} to={`/blog/${item.slug}`} className="post-card"><div className="post-card__media"><img src={item.image} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}} /><span className="post-card__tag">{item.category}</span></div><div className="post-card__body"><div className="post-card__meta"><span><Icon name="calendar" size={14} />{item.date}</span><span><Icon name="clock" size={14} />{item.readTime}</span></div><h3 className="post-card__title">{item.title}</h3><p className="post-card__excerpt">{item.excerpt}</p><span className="link-arrow post-card__link">Read article<Icon name="arrow-right" size={16} /></span></div></Link>))}</div></div></section>);
}
