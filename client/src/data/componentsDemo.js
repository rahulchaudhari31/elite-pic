const componentsDemo = {
  hero: {
    eyebrow: 'Design system',
    title: 'UI component library',
    subtitle:
      'A single reference page for every reusable building block used across ElitePic. Each component is data-driven and rendered from this file.',
    breadcrumb: [
      { label: 'Home', to: '/' },
      { label: 'Components' },
    ],
    highlights: ['SectionHeading', 'Cards', 'Steps', 'Accordion', 'CTAs'],
  },

  heading: {
    eyebrow: 'SectionHeading',
    title: 'A centred heading with an optional subtitle',
    subtitle:
      'Use the eyebrow for context, the title for the main message, and the subtitle for supporting detail.',
  },

  infoBoxes: [
    {
      icon: 'book-open',
      eyebrow: 'InfoBox',
      title: 'Default panel',
      text: 'The default InfoBox sits on a white card with a thick blue left border and a book icon.',
      paragraphs: [
        'Use paragraphs for short explanatory copy that sets up the checklist below.',
      ],
      listTitle: 'What this panel supports',
      items: [
        'An eyebrow, title and icon',
        'One or more body paragraphs',
        'A titled checklist with blue markers',
      ],
      callout: 'Callouts highlight a key point without breaking the reading flow.',
      button: { label: 'Request an assessment', to: '/contact' },
    },
    {
      variant: 'info',
      icon: 'info',
      eyebrow: 'InfoBox',
      title: 'Info variant',
      text: 'The info variant uses a light-blue background and an information icon for softer guidance.',
      items: [
        'Ideal for tips and context',
        'Keeps the same structure as the default panel',
        'Pairs well with a checklist',
      ],
      listTitle: 'When to use it',
    },
  ],

  checks: {
    eyebrow: 'CheckCard',
    heading: 'Two-column checklist grid',
    text: 'Each item gets a blue circular check icon and can be a plain string or an object.',
    columns: 2,
    items: [
      'Plain string items render with the default check icon',
      { title: 'Object items', text: 'Add a title and supporting text when a line needs more detail.' },
      'Columns adapt between two and four across breakpoints',
      { title: 'Consistent spacing', text: 'The grid keeps every card aligned regardless of length.' },
    ],
  },

  features: {
    eyebrow: 'FeatureCard',
    heading: 'Three-column feature grid',
    text: 'Rounded-square light-blue icons introduce each feature with a title and description.',
    columns: 3,
    items: [
      { icon: 'shield-check', title: 'Regulated advice', text: 'Every recommendation is grounded in current Immigration Rules.' },
      { icon: 'document', title: 'Evidence planning', text: 'Clear checklists remove guesswork from document preparation.' },
      { icon: 'users', title: 'Family applications', text: 'Coordinated support for partners and dependants.' },
      { icon: 'clock', title: 'Deadline tracking', text: 'We map key dates so nothing is left to the last minute.' },
      { icon: 'graduation', title: 'Knowledge transfer', text: 'Plain-English guidance so you understand each step.' },
      { icon: 'badge-check', title: 'Decision support', text: 'Next steps are agreed before a decision lands.' },
    ],
  },

  warnings: {
    eyebrow: 'WarningCard',
    heading: 'Warning cards for common risks',
    text: 'Same layout as FeatureCard, but with an orange accent and alert icon.',
    columns: 3,
    items: [
      { icon: 'alert', title: 'Missing evidence', text: 'Gaps in a document trail are a leading cause of refusal.' },
      { icon: 'alert', title: 'Excess absences', text: 'Travel beyond the permitted limit can break continuous residence.' },
      { icon: 'alert', title: 'Late applications', text: 'Applying after a visa expires can trigger serious consequences.' },
    ],
  },

  steps: {
    eyebrow: 'StepList',
    heading: 'A numbered process inside one soft card',
    text: 'Numbered blue circles guide the reader through an ordered sequence.',
    steps: [
      { title: 'Book an assessment', text: 'We learn about your circumstances and confirm the right route.' },
      { title: 'Prepare the evidence', text: 'You receive a tailored checklist and we review every document.' },
      { title: 'Submit with confidence', text: 'We complete and check the application before it is filed.' },
      { title: 'Plan the next stage', text: 'After the decision, we map out citizenship or extension timing.' },
    ],
  },

  salary: {
    eyebrow: 'SalaryCard',
    heading: 'Salary thresholds at a glance',
    text: 'Small cards present a value with a title and a short note.',
    columns: 3,
    items: [
      { icon: 'salary', title: 'General threshold', value: '£38,700', note: 'Standard Skilled Worker salary floor.' },
      { icon: 'salary', title: 'New entrant', value: '£30,960', note: 'Reduced rate for eligible applicants.' },
      { icon: 'salary', title: 'Going rate', value: 'Role-based', note: 'Must also meet the occupation going rate.' },
    ],
  },

  fees: {
    eyebrow: 'FeeCard',
    heading: 'Fees and charges',
    text: 'The FeeCard uses the same structure with an orange icon accent.',
    columns: 2,
    items: [
      { icon: 'fee', title: 'Application fee', value: '£1,500', note: 'Per applicant, paid to the Home Office.' },
      { icon: 'fee', title: 'Immigration Health Surcharge', value: '£1,035/yr', note: 'Charged for the length of the visa.' },
    ],
  },

  faqs: {
    eyebrow: 'Accordion',
    heading: 'Frequently asked questions',
    text: 'One panel opens at a time, with a smooth height transition.',
    items: [
      { question: 'Can I open more than one panel at once?', answer: 'No. The accordion keeps a single panel open so the page stays tidy.' },
      { question: 'Does it animate?', answer: 'Yes. A grid-template-rows transition expands and collapses each panel smoothly.' },
      { question: 'Can I set a default open item?', answer: 'Pass defaultOpen with the index you want open on first render.' },
    ],
  },

  cta: {
    eyebrow: 'CTABanner',
    title: 'Ready to take the next step?',
    text: 'A dark navy banner with a short message and a white pill button.',
    button: { label: 'Book a consultation', to: '/contact' },
  },

  help: {
    eyebrow: 'HelpSection',
    title: 'How we can help',
    text: 'A full-width navy section with a two-column checklist and a white pill button.',
    panelTitle: 'Everything included',
    items: [
      'Route and eligibility assessment',
      'Tailored document checklist',
      'Line-by-line evidence review',
      'Application completion and submission',
      'Deadline and travel planning',
      'Post-decision next steps',
    ],
    actions: [{ label: 'Talk to an adviser', to: '/contact' }],
  },
};

export default componentsDemo;
