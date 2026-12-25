import blog1 from '../assets/blog-1.svg';
import blog2 from '../assets/blog-2.svg';
import blog3 from '../assets/blog-3.svg';

const blog = {
  hero: {
    eyebrow: 'Insights',
    title: 'Immigration news, explained',
    subtitle:
      'Practical articles on UK immigration, sponsor compliance and the changes that affect individuals and employers.',
    breadcrumb: [
      { label: 'Home', to: '/' },
      { label: 'Blog' },
    ],
    highlights: ['Expert insight', 'Plain English', 'Updated regularly'],
    actions: [
      { label: 'Book a consultation', to: '/contact' },
      { label: 'Browse FAQs', to: '/faq', variant: 'outline-light' },
    ],
  },

  categories: ['All', 'Citizenship', 'Employers', 'Family', 'Business'],

  posts: [
    {
      id: 'citizenship-absences',
      title: 'Citizenship applications: how absences can affect your case',
      excerpt:
        'Travel is part of life, but too many days abroad can derail a naturalisation application. Here is how the residence rules work in practice.',
      category: 'Citizenship',
      date: '12 November 2026',
      readTime: '6 min read',
      author: 'Sarah Khan',
      image: blog1,
    },
    {
      id: 'sponsor-compliance-visit',
      title: 'What really happens during a UKVI sponsor compliance visit',
      excerpt:
        'From document checks to staff interviews, we break down the compliance visit process and how to prepare your team with confidence.',
      category: 'Employers',
      date: '28 October 2026',
      readTime: '8 min read',
      author: 'James Okafor',
      image: blog2,
    },
    {
      id: 'partner-visa-evidence',
      title: 'Partner visa evidence: building a consistent story',
      excerpt:
        'Strong partner applications are not about volume — they are about consistency. A practical guide to the evidence that matters.',
      category: 'Family',
      date: '9 October 2026',
      readTime: '7 min read',
      author: 'Meera Lal',
      image: blog3,
    },
    {
      id: 'innovator-founder-endorsement',
      title: 'Innovator Founder: what endorsing bodies look for',
      excerpt:
        'Innovation, viability and scalability are the three tests every founder must pass. Here is how to evidence them clearly.',
      category: 'Business',
      date: '21 September 2026',
      readTime: '6 min read',
      author: 'Sarah Khan',
      image: blog1,
    },
    {
      id: 'right-to-work-checks',
      title: 'Right-to-work checks: a simple guide for HR teams',
      excerpt:
        'Avoid the most common right-to-work mistakes with a clear process for checking, recording and re-checking employees.',
      category: 'Employers',
      date: '3 September 2026',
      readTime: '5 min read',
      author: 'James Okafor',
      image: blog3,
    },
    {
      id: 'ilr-timing',
      title: 'When should you apply for ILR? Timing matters',
      excerpt:
        'Applying too early can waste a fee. We explain the 28-day rule, qualifying periods and how to plan your application date.',
      category: 'Citizenship',
      date: '18 August 2026',
      readTime: '6 min read',
      author: 'Meera Lal',
      image: blog2,
    },
  ],

  cta: {
    eyebrow: 'Need tailored advice?',
    title: 'Every case is different — let us look at yours',
    text: 'Articles are a starting point. A consultation gives you advice specific to your circumstances.',
    primary: { label: 'Book a consultation', to: '/contact' },
    secondary: { label: 'Visit our FAQ', to: '/faq' },
  },
};

export default blog;
