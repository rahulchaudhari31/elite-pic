import HeroSection from './components/HeroSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import WhyTrainingSection from './components/WhyTrainingSection.jsx';
import AttendSection from './components/AttendSection.jsx';
import CoursesSection from './components/CoursesSection.jsx';
import FormatsSection from './components/FormatsSection.jsx';
import OutcomesSection from './components/OutcomesSection.jsx';
import CtaSection from './components/CtaSection.jsx';
import HelpSectionBlock from './components/HelpSectionBlock.jsx';
import FaqsSection from './components/FaqsSection.jsx';

export default function Training() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <WhyTrainingSection />
      <AttendSection />
      <CoursesSection />
      <FormatsSection />
      <OutcomesSection />
      <CtaSection />
      <HelpSectionBlock />
      <FaqsSection />
    </>
  );
}

export {
  HeroSection,
  IntroSection,
  WhyTrainingSection,
  AttendSection,
  CoursesSection,
  FormatsSection,
  OutcomesSection,
  CtaSection,
  HelpSectionBlock,
  FaqsSection,
};
