import HeroSection from './components/HeroSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import CanDoSection from './components/CanDoSection.jsx';
import CannotDoSection from './components/CannotDoSection.jsx';
import RequirementsSection from './components/RequirementsSection.jsx';
import DurationSection from './components/DurationSection.jsx';
import DocumentsSection from './components/DocumentsSection.jsx';
import RefusalsSection from './components/RefusalsSection.jsx';
import CtaSection from './components/CtaSection.jsx';
import HelpSectionBlock from './components/HelpSectionBlock.jsx';
import FaqsSection from './components/FaqsSection.jsx';

export default function VisitVisa() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <CanDoSection />
      <CannotDoSection />
      <RequirementsSection />
      <DurationSection />
      <DocumentsSection />
      <RefusalsSection />
      <CtaSection />
      <HelpSectionBlock />
      <FaqsSection />
    </>
  );
}

export {
  HeroSection,
  IntroSection,
  CanDoSection,
  CannotDoSection,
  RequirementsSection,
  DurationSection,
  DocumentsSection,
  RefusalsSection,
  CtaSection,
  HelpSectionBlock,
  FaqsSection,
};
