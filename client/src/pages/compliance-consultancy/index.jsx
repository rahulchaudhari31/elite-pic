import HeroSection from './components/HeroSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import WhoSection from './components/WhoSection.jsx';
import WhySection from './components/WhySection.jsx';
import CtaSection from './components/CtaSection.jsx';
import HelpSectionBlock from './components/HelpSectionBlock.jsx';
import FaqsSection from './components/FaqsSection.jsx';

export default function ComplianceConsultancy() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <WhoSection />
      <WhySection />
      <CtaSection />
      <HelpSectionBlock />
      <FaqsSection />
    </>
  );
}

export {
  HeroSection,
  IntroSection,
  ServicesSection,
  WhoSection,
  WhySection,
  CtaSection,
  HelpSectionBlock,
  FaqsSection,
};
