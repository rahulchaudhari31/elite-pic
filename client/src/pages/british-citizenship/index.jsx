import HeroSection from './components/HeroSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import WhatIsSection from './components/WhatIsSection.jsx';
import EligibilitySection from './components/EligibilitySection.jsx';
import FeeCtaSection from './components/FeeCtaSection.jsx';
import HowToApplySection from './components/HowToApplySection.jsx';
import DocumentsSection from './components/DocumentsSection.jsx';
import HelpSectionBlock from './components/HelpSectionBlock.jsx';
import FaqsSection from './components/FaqsSection.jsx';

export default function BritishCitizenship() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <WhatIsSection />
      <EligibilitySection />
      <FeeCtaSection />
      <HowToApplySection />
      <DocumentsSection />
      <HelpSectionBlock />
      <FaqsSection />
    </>
  );
}

export {
  HeroSection,
  IntroSection,
  WhatIsSection,
  EligibilitySection,
  FeeCtaSection,
  HowToApplySection,
  DocumentsSection,
  HelpSectionBlock,
  FaqsSection,
};
