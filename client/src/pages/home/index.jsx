import HomeHeroSection from './components/HeroSection.jsx';
import TrustStripSection from './components/TrustStripSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import AboutPreviewSection from './components/AboutPreviewSection.jsx';
import WhySection from './components/WhySection.jsx';
import ProcessSection from './components/ProcessSection.jsx';
import HomeHelpSection from './components/HelpSection.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import FaqPreviewSection from './components/FaqPreviewSection.jsx';
import HomeCtaSection from './components/CtaSection.jsx';

export default function Home() {
  return (
    <>
      <HomeHeroSection />
      <TrustStripSection />
      <ServicesSection />
      <AboutPreviewSection />
      <WhySection />
      <ProcessSection />
      <HomeHelpSection />
      <TestimonialsSection />
      <FaqPreviewSection />
      <HomeCtaSection />
    </>
  );
}

export {
  HomeHeroSection,
  TrustStripSection,
  ServicesSection,
  AboutPreviewSection,
  WhySection,
  ProcessSection,
  HomeHelpSection,
  TestimonialsSection,
  FaqPreviewSection,
  HomeCtaSection,
};
