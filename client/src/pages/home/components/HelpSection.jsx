import home from '../../../data/home.js';
import HelpSection from '../../../components/ui/HelpSection.jsx';

export default function HomeHelpSection() {
  const { help } = home;
  return <HelpSection {...help} />;
}

