import componentsDemo from './componentsDemo.js';

const byName = (arr, name) => arr.find((x) => x.name === name) || null;

export const componentCatalog = [
  { slug: 'section-heading', name: 'SectionHeading', description: 'Centered or left-aligned heading with optional eyebrow and subtitle.' },
  { slug: 'info-box', name: 'InfoBox', description: 'Panel for explanatory copy with checklist, callout, and action.' },
  { slug: 'check-card', name: 'CheckCard', description: 'Grid of checklist items with icon markers.' },
  { slug: 'feature-card', name: 'FeatureCard', description: 'Feature grid with icon, title, text, and optional links.' },
  { slug: 'warning-card', name: 'WarningCard', description: 'Risk/warning cards with alert styling.' },
  { slug: 'step-list', name: 'StepList', description: 'Numbered process steps inside a card.' },
  { slug: 'salary-card', name: 'SalaryCard', description: 'Compact cards for salary thresholds/values.' },
  { slug: 'fee-card', name: 'FeeCard', description: 'Fee/value cards with accent icon.' },
  { slug: 'accordion', name: 'Accordion', description: 'Expandable FAQ/question list.' },
  { slug: 'cta-banner', name: 'CTABanner', description: 'Call-to-action banner with primary/secondary actions.' },
  { slug: 'help-section', name: 'HelpSection', description: 'Full-width support section with checklist and actions.' },
  { slug: 'button', name: 'Button', description: 'Primary action button/link with variants and arrow.' },
  { slug: 'icon', name: 'Icon', description: 'SVG icon wrapper used across the UI.' },
  { slug: 'intro-paragraph', name: 'IntroParagraph', description: 'Introductory paragraph block for page leads.' },
  { slug: 'plain-checklist', name: 'PlainChecklist', description: 'Simple checklist/list without card chrome.' },
  { slug: 'stack-card', name: 'StackCard', description: 'Stacked cards for grouped items.' },
  { slug: 'text-card', name: 'TextCard', description: 'Text-only content cards.' },
  { slug: 'info-card', name: 'InfoCard', description: 'Small informational card.' },
  { slug: 'service-page', name: 'ServicePage', description: 'Full page composition for service data objects.' },
];

export const demoProps = {
  'section-heading': componentsDemo.heading,
  'info-box': componentsDemo.infoBoxes[0],
  'check-card': componentsDemo.checks,
  'feature-card': componentsDemo.features,
  'warning-card': componentsDemo.warnings,
  'step-list': componentsDemo.steps,
  'salary-card': componentsDemo.salary,
  'fee-card': componentsDemo.fees,
  'accordion': componentsDemo.faqs,
  'cta-banner': componentsDemo.cta,
  'help-section': componentsDemo.help,
  'button': { label: 'Book a consultation', to: '/contact', arrow: true },
  'icon': { name: 'shield-check', size: 28 },
  'intro-paragraph': { text: componentsDemo.hero.subtitle },
  'plain-checklist': { items: ['Confirm eligibility', 'Prepare evidence', 'Submit application', 'Plan next steps'], columns: 2, bordered: true },
  'stack-card': { columns: 2, items: [{ title: 'Route option A', text: 'For applicants with a qualifying partner.', items: ['Clear eligibility', 'Document checklist'] }, { title: 'Route option B', text: 'For family members joining in the UK.', items: ['Financial evidence', 'Relationship proof'] }] },
  'text-card': { columns: 2, items: [{ title: 'In-person', text: 'Meet us at our Birmingham office by appointment.' }, { title: 'Remote', text: 'Phone or video consultations available nationwide.' }] },
  'info-card': { icon: 'shield-check', title: 'IAA regulated', text: 'Regulated advice you can trust.' },
  'service-page': null,
};

export default componentCatalog;
