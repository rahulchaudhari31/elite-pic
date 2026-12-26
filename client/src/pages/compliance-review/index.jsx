import HeroSection from './components/HeroSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import WhatIsSection from './components/WhatIsSection.jsx';
import UkviChecksSection from './components/UkviChecksSection.jsx';
import DutiesSection from './components/DutiesSection.jsx';
import ConsequencesSection from './components/ConsequencesSection.jsx';
import CoversSection from './components/CoversSection.jsx';
import CtaSection from './components/CtaSection.jsx';
import HelpSectionBlock from './components/HelpSectionBlock.jsx';
import FaqsSection from './components/FaqsSection.jsx';

export default function ComplianceReview() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <WhatIsSection />
      <UkviChecksSection />
      <DutiesSection />
      <ConsequencesSection />
      <CoversSection />
      <CtaSection />
      <HelpSectionBlock />
      <FaqsSection />
    </>
  );
}

export {
  HeroSection,
  IntroSection,
  WhatIsSection,
  UkviChecksSection,
  DutiesSection,
  ConsequencesSection,
  CoversSection,
  CtaSection,
  HelpSectionBlock,
  FaqsSection,
};
