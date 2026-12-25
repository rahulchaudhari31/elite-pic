const about = {
  hero: {
    eyebrow: 'About ElitePic',
    title: 'Human advice for a complex system',
    subtitle:
      'We are an IAA-regulated immigration consultancy based in Birmingham, helping people and businesses across the UK move forward with confidence.',
    breadcrumb: [
      { label: 'Home', to: '/' },
      { label: 'About' },
    ],
    highlights: ['IAA regulated', 'Solicitor-led', 'Birmingham based', 'Nationwide support'],
    actions: [
      { label: 'Meet the team', href: '#team' },
      { label: 'Book a consultation', to: '/contact', variant: 'outline-light' },
    ],
  },

  intro: {
    eyebrow: 'Our story',
    title: 'Founded on clarity, built on results',
    paragraphs: [
      'ElitePic was created after years of seeing talented people and responsible employers struggle with a process that often feels opaque. We wanted to change that: to offer advice that is technically strong, genuinely personal and easy to understand.',
      'Today our team supports individuals, families and licensed sponsors across the UK. We take the time to understand your circumstances, then build a strategy around them — not a template.',
      'Whether you are applying for citizenship, bringing a loved one to the UK or preparing for a UKVI compliance visit, you will work with advisers who explain each step and stay with you until the decision.',
    ],
    stats: [
      { value: '15+', label: 'Years of combined experience' },
      { value: '4,000+', label: 'Applications supported' },
      { value: '98%', label: 'Client satisfaction' },
      { value: '40+', label: 'Countries represented' },
    ],
  },

  values: {
    eyebrow: 'What guides us',
    title: 'The standards behind every case',
    text: 'Our values are not slogans on a wall — they shape how we advise, prepare and communicate.',
    items: [
      {
        icon: 'scale',
        title: 'Honest advice',
        text: 'We tell you what is realistic, including when an application is unlikely to succeed. You deserve the truth before you spend money.',
      },
      {
        icon: 'shield-check',
        title: 'Meticulous preparation',
        text: 'Immigration cases turn on detail. Every document is reviewed, cross-checked and prepared to the standard UKVI expects.',
      },
      {
        icon: 'users',
        title: 'Genuinely personal',
        text: 'You are not a case number. We take time to understand your goals and keep you informed at every stage.',
      },
    ],
  },

  team: {
    eyebrow: 'Our people',
    title: 'Experienced advisers, on your side',
    text: 'A multidisciplinary team spanning immigration law, compliance and business sponsorship.',
    members: [
      {
        initials: 'SK',
        name: 'Sarah Khan',
        role: 'Founder & Principal Adviser',
        bio: 'Leads complex personal and family applications with over 15 years in UK immigration.',
      },
      {
        initials: 'JO',
        name: 'James Okafor',
        role: 'Head of Corporate Immigration',
        bio: 'Advises licensed sponsors on compliance, audits and workforce planning.',
      },
      {
        initials: 'ML',
        name: 'Meera Lal',
        role: 'Senior Case Manager',
        bio: 'Oversees application quality and keeps clients updated from submission to decision.',
      },
    ],
  },

  commitments: {
    eyebrow: 'Our commitment',
    title: 'What working with us looks like',
    items: [
      'A clear fixed-fee quote before any work begins',
      'Named adviser and direct contact throughout your case',
      'Document checklists tailored to your route',
      'Regular progress updates and honest timelines',
      'Confidential advice in person, by phone or online',
      'Support for dependants and family members',
    ],
  },

  cta: {
    eyebrow: 'Work with us',
    title: 'Let us take the uncertainty out of your application',
    text: 'Book a no-obligation consultation and find out where you stand.',
    primary: { label: 'Book a consultation', to: '/contact' },
    secondary: { label: 'Explore our services', to: '/immigration/british-citizenship' },
  },
};

export default about;
