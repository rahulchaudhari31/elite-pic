import blog from '../../../data/blog.js';
import PageHero from '../../../components/layout/PageHero.jsx';
export default function BlogHeroSection(){ return <PageHero {...blog.hero} />; }
