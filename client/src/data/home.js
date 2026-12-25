const home = {
  hero: {
    eyebrow: 'IAA-regulated · Birmingham based',
    title: 'UK immigration,',
    titleAccent: 'made clear and confident',
    text:
      'ElitePic helps individuals, families and employers navigate UK immigration with calm, expert guidance. From first questions to final decision, you get a solicitor-led strategy and an adviser who knows your case.',
    primary: { label: 'Book a consultation', to: '/contact' },
    secondary: { label: 'Explore our services', href: '#services' },
    stats: [
      { value: '15+', label: 'Years of expertise' },
      { value: '4,000+', label: 'Applications supported' },
      { value: '98%', label: 'Client satisfaction' },
    ],
    floats: {
      top: { title: 'IAA regulated', sub: 'Trusted advice, every step' },
      bottom: { value: '98%', title: 'Client satisfaction', sub: 'Based on client feedback' },
    },
  },

  trust: {
    label: 'Regulated, trusted and recognised',
    items: [
      { icon: 'shield-check', text: 'IAA regulated advisers' },
      { icon: 'award', text: 'Solicitor-led strategy' },
      { icon: 'map-pin', text: 'Birmingham based' },
      { icon: 'globe', text: 'Clients nationwide' },
    ],
  },

  services: {
    eyebrow: 'What we do',
    heading: 'Immigration advice for every chapter',
    text:
      'Whether you are settling in the UK, bringing family together or building a workforce, our specialists cover the routes that matter most.',
    actionLabel: 'Learn more',
    items: [
      {
        icon: 'passport',
        title: 'British Citizenship',
        text: 'Naturalisation and registration applications prepared with care, from eligibility to your ceremony.',
        to: '/immigration/british-citizenship',
      },
      {
        icon: 'badge-check',
        title: 'Indefinite Leave to Remain',
        text: 'Settlement advice for work, family and long-residence routes, including complex absence issues.',
        to: '/immigration/ilr',
      },
      {
        icon: 'trending-up',
        title: 'Innovator Founder',
        text: 'Endorsement, business planning and application support for founders launching in the UK.',
        to: '/immigration/innovator-founder',
      },
      {
        icon: 'heart',
        title: 'Partner & Family',
        text: 'Spouse, partner, child and parent applications that keep families together.',
        to: '/immigration/partner-family',
      },
      {
        icon: 'plane',
        title: 'Visit Visa',
        text: 'Clear guidance for tourists, family visitors and business travellers to the UK.',
        to: '/immigration/visit-visa',
      },
      {
        icon: 'document',
        title: 'Certificate of Sponsorship',
        text: 'Assign, manage and evidence Certificates of Sponsorship correctly through the SMS.',
        to: '/sponsor-licence/certificate-of-sponsorship',
      },
      {
        icon: 'shield-check',
        title: 'Compliance & Consultancy',
        text: 'Ongoing sponsor duties, HR systems and audit-ready record keeping made simple.',
        to: '/sponsor-licence/compliance-and-consultancy',
      },
      {
        icon: 'search',
        title: 'Compliance Review',
        text: 'A structured review of your sponsor licence ahead of a UKVI visit or renewal.',
        to: '/sponsor-licence/compliance-review',
      },
      {
        icon: 'graduation',
        title: 'Sponsor Training',
        text: 'Practical training for HR teams on right to work, reporting and sponsor duties.',
        to: '/sponsor-licence/training',
      },
    ],
  },

  about: {
    icon: 'building',
    eyebrow: 'About us',
    title: 'A specialist immigration practice in Birmingham',
    paragraphs: [
      'ElitePic brings together regulated immigration advisers and a solicitor-led case strategy to give individuals, families and employers a clear, honest route through the UK immigration system.',
      'We are based in Birmingham and support clients nationwide by phone, video call and in person.',
    ],
    items: [
      { title: 'IAA-regulated advisers', text: 'Regulated advice you can trust.' },
      { title: 'Solicitor-led strategy', text: 'Every case is built with legal oversight.' },
      { title: 'Fixed fees', text: 'Clear costs agreed before we begin.' },
      { title: 'Nationwide support', text: 'Remote appointments across the UK.' },
    ],
    button: { label: 'More about us', to: '/about' },
  },

  why: {
    eyebrow: 'Why ElitePic',
    heading: 'A partner who knows the detail',
    text:
      'Immigration decisions can turn on small details. We build a strategy around your circumstances, then prepare every document with the precision UKVI expects.',
    paragraphs: [
      'Our advisers combine legal expertise with real-world experience of the Home Office process. You will always know what stage your case is at, what we need next and what happens if something changes.',
      'We work with individuals, families and licensed sponsors across the UK, offering fixed-fee packages and honest advice about your options.',
    ],
    checks: [
      'IAA-regulated advisers and a solicitor-led case strategy',
      'Transparent fixed fees agreed before we begin',
      'Document review and quality checks on every application',
      'Clear timelines and progress updates throughout',
      'Support for dependants and family members',
      'Confidential advice in person, by phone or online',
    ],
    stats: [
      { value: '15+', label: 'Years of experience' },
      { value: '4,000+', label: 'Applications supported' },
      { value: '98%', label: 'Client satisfaction' },
      { value: '< 24h', label: 'Typical response time' },
    ],
    panel: {
      title: 'Not sure where to start?',
      text: 'Book a free eligibility check. We will listen, explain your options and tell you honestly what is possible.',
      button: { label: 'Get started', to: '/contact' },
    },
  },

  process: {
    eyebrow: 'How it works',
    heading: 'A clear route from question to outcome',
    text: 'Four straightforward stages, with no jargon and no surprises.',
    steps: [
      {
        title: 'Free eligibility check',
        text: 'Tell us about your situation and we will confirm which routes are realistic for you.',
      },
      {
        title: 'Tailored strategy',
        text: 'We map the requirements, risks and evidence you will need, with a fixed-fee quote.',
      },
      {
        title: 'Prepare & submit',
        text: 'We prepare, review and quality-check your application before it is submitted.',
      },
      {
        title: 'Ongoing support',
        text: 'We track progress, respond to requests and advise on next steps after the decision.',
      },
    ],
  },

  help: {
    eyebrow: 'For employers',
    title: 'Sponsor licence support that stands up to scrutiny',
    text:
      'A sponsor licence brings opportunity and responsibility. Our compliance team helps you meet every duty, keep clean records and stay ready for a UKVI visit.',
    actions: [
      { label: 'Sponsor licence services', to: '/sponsor-licence/compliance-and-consultancy', variant: 'light' },
      { label: 'Talk to our team', to: '/contact', variant: 'outline-light' },
    ],
    panelTitle: 'How we support sponsors',
    items: [
      { title: 'Compliance health checks', text: 'Find gaps before the Home Office does.' },
      { title: 'Certificate of Sponsorship', text: 'Assign and evidence CoS with confidence.' },
      { title: 'Mock audits', text: 'Practical preparation for a UKVI compliance visit.' },
      { title: 'HR training', text: 'Give your team the knowledge to stay compliant.' },
    ],
  },

  testimonials: {
    eyebrow: 'Client stories',
    heading: 'Advice that people trust',
    text: 'A few words from clients we have supported on their UK immigration journey.',
    items: [
      {
        quote:
          'ElitePic made a stressful process feel manageable. Every document was checked, every question answered, and our visa was approved first time.',
        name: 'Aisha R.',
        role: 'Spouse visa client',
        initials: 'AR',
      },
      {
        quote:
          'As a growing business we needed our sponsor licence to be right. The mock audit was invaluable — we knew exactly what to expect.',
        name: 'Daniel M.',
        role: 'HR Director, technology firm',
        initials: 'DM',
      },
      {
        quote:
          'After a previous refusal I was unsure where to turn. The team rebuilt my application and explained everything clearly.',
        name: 'Priya S.',
        role: 'Indefinite Leave to Remain client',
        initials: 'PS',
      },
    ],
  },

  faqs: {
    eyebrow: 'Common questions',
    heading: 'Questions we hear most',
    text: 'If your question is not here, our team is always happy to help.',
    viewAllLabel: 'View all FAQs',
    items: [
      {
        question: 'Are you regulated to give immigration advice?',
        answer:
          'Yes. ElitePic is regulated by the Immigration Advice Authority (IAA), which means our advisers meet the required standards for providing immigration advice and services in the UK.',
      },
      {
        question: 'Do you offer fixed fees?',
        answer:
          'We do. After an initial eligibility assessment we provide a clear fixed-fee quote for the work involved, so you know the cost before you commit.',
      },
      {
        question: 'Can you help if I have had a previous refusal?',
        answer:
          'Yes. Refusals are one of our specialisms. We review the decision, identify what went wrong and advise on the strongest route forward, including administrative reviews and fresh applications.',
      },
      {
        question: 'Do I need to visit your Birmingham office?',
        answer:
          'No. We support clients nationwide and can work with you by phone, video call or email. In-person appointments are available in Birmingham if you prefer.',
      },
      {
        question: 'How long does an application take?',
        answer:
          'Processing times vary by route and change regularly. We will give you a realistic estimate for your application and keep you updated throughout.',
      },
    ],
  },

  cta: {
    eyebrow: 'Let us help',
    title: 'Your next chapter starts with a conversation',
    text:
      'Tell us where you are and where you want to be. We will explain your options clearly and honestly, with no obligation.',
    primary: { label: 'Book a consultation', to: '/contact' },
    secondary: { label: 'Read our FAQs', to: '/faq' },
  },
};

export default home;
