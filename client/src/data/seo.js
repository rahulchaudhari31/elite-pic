export const SITE = {
  name: 'ElitePic',
  legalName: 'Elite Personnel & Immigration Consultancy',
  url: 'https://www.elitepic.co.uk',
  phone: '+44 121 778 2400',
  email: 'immigration@elitepic.co.uk',
  address: 'Unit 1, 1204B Stratford Road, Birmingham B28 8HN',
  ogImage: '/images/british-citizenship.png',
};

const PAGES = {
  '/': {
    title: 'ElitePic | UK Immigration & Sponsor Licence Experts',
    description:
      'IAA-regulated UK immigration advice in Birmingham. Expert support for British citizenship, ILR, partner visas, Innovator Founder and sponsor licence compliance.',
  },
  '/about': {
    title: 'About ElitePic | IAA-Regulated Immigration Advisers',
    description:
      'Meet ElitePic, a Birmingham-based immigration consultancy helping individuals and employers navigate UK immigration with clear, regulated advice.',
  },
  '/immigration/british-citizenship': {
    title: 'British Citizenship & Naturalisation | ElitePic',
    description:
      'Apply for British citizenship with confidence. We assess residence, absences and evidence, then manage your naturalisation application from start to finish.',
  },
  '/immigration/ilr': {
    title: 'Indefinite Leave to Remain (ILR) | ElitePic',
    description:
      'Settle in the UK with expert ILR support. We check your qualifying period, absences and evidence before preparing and submitting your application.',
  },
  '/immigration/innovator-founder': {
    title: 'Innovator Founder Visa Support | ElitePic',
    description:
      'Endorsement and Innovator Founder visa guidance for founders building a business in the UK. Business plan, endorsement and application support.',
  },
  '/immigration/partner-family': {
    title: 'Partner & Family Visa Advice | ElitePic',
    description:
      'Join or remain with family in the UK. Practical support with partner visas, relationship evidence, financial requirements and dependant applications.',
  },
  '/immigration/visit-visa': {
    title: 'UK Visit Visa Support | ElitePic',
    description:
      'Visit visa applications for tourism, family visits and business travel. We help you prepare a clear purpose, funding and ties-to-home evidence pack.',
  },
  '/sponsor-licence/certificate-of-sponsorship': {
    title: 'Certificate of Sponsorship Support | ElitePic',
    description:
      'Assign Certificates of Sponsorship correctly and stay compliant. Guidance for sponsor licence holders on CoS requests, defined CoS and worker records.',
  },
  '/sponsor-licence/compliance-and-consultancy': {
    title: 'Sponsor Compliance & Consultancy | ElitePic',
    description:
      'Ongoing sponsor licence compliance support for UK employers. HR audits, record keeping, SMS reporting and practical consultancy from ElitePic.',
  },
  '/sponsor-licence/compliance-review': {
    title: 'Sponsor Compliance Review | ElitePic',
    description:
      'Prepare for a UKVI sponsor compliance visit with a mock audit. We review records, right-to-work checks, reporting duties and remediation actions.',
  },
  '/sponsor-licence/training': {
    title: 'Sponsor Licence Training | ElitePic',
    description:
      'Practical sponsor licence training for HR teams. Learn right-to-work checks, SMS duties, record keeping and how to be inspection-ready.',
  },
  '/blog': {
    title: 'UK Immigration Insights & Guides | ElitePic',
    description:
      'Plain-English guides to UK immigration, sponsor compliance, settlement and family visas, written by the ElitePic advisory team.',
  },
  '/faq': {
    title: 'UK Immigration FAQs | ElitePic',
    description:
      'Answers to common questions about UK visas, British citizenship, ILR, sponsor licences, fees, timelines and working with ElitePic.',
  },
  '/contact': {
    title: 'Contact ElitePic | Birmingham Immigration Advisers',
    description:
      'Speak to an IAA-regulated immigration adviser in Birmingham. Call 0121 778 2400, email us or book a free eligibility consultation online.',
  },
  '/components': {
    title: 'UI Components | ElitePic',
    description: 'Browse every UI component used across the ElitePic website.',
  },
  '/components-demo': {
    title: 'UI Component Library | ElitePic',
    description: 'A reference page for reusable UI building blocks used across ElitePic.',
  },
  '/page-components': {
    title: 'Page Components | ElitePic',
    description: 'See which UI components are used on each page of the ElitePic website.',
  },
};

const FALLBACK = {
  title: 'Page Not Found | ElitePic',
  description:
    'The page you are looking for could not be found. Explore ElitePic immigration services or contact our Birmingham team for help.',
  noindex: true,
};

export function getSeo(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (PAGES[clean]) return PAGES[clean];
  if (clean.startsWith('/blog/')) {
    return {
      title: 'Immigration Insight | ElitePic',
      description: 'Practical UK immigration guidance and insight from the ElitePic advisory team.',
    };
  }
  if (clean.startsWith('/components/')) {
    const name = clean.split('/').pop().replace(/-/g, ' ');
    return {
      title: `${name.replace(/\b\w/g, (m) => m.toUpperCase())} Component | ElitePic`,
      description: 'Preview and usage details for an ElitePic UI component.',
    };
  }
  if (clean.startsWith('/page-components/')) {
    const name = clean.split('/').pop().replace(/-/g, ' ');
    return {
      title: `${name.replace(/\b\w/g, (m) => m.toUpperCase())} Page Components | ElitePic`,
      description: 'See the components used on this ElitePic page.',
    };
  }
  return FALLBACK;
}

export default PAGES;
