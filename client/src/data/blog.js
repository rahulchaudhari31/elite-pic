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
      slug: 'citizenship-absences',
      title: 'Citizenship applications: how absences can affect your case',
      excerpt:
        'Travel is part of life, but too many days abroad can derail a naturalisation application. Here is how the residence rules work in practice.',
      content:
        'British citizenship applications are assessed against strict residence requirements. Adults normally need five years of lawful residence before applying, and no more than 450 days outside the UK in that period. In the final 12 months, the limit is 90 days.\n\nThose limits are not simply administrative. Caseworkers look at the pattern of travel, the reason for absences and whether the UK has remained your permanent home. Short business trips or family holidays are usually straightforward; long or repeated absences need a clear explanation.\n\nThe Home Office can exercise discretion in limited circumstances, but you should never assume it will. Keep a complete travel log, match it to passport stamps and airline records, and calculate your days carefully before you submit.\n\nIf your travel history is complex, start with a full absence review. It is far safer to wait for your earliest eligible date than to lose a fee to an avoidable refusal.',
      category: 'Citizenship',
      date: '12 November 2026',
      readTime: '6 min read',
      author: 'Sarah Khan',
      image: blog1,
    },
    {
      id: 'sponsor-compliance-visit',
      slug: 'sponsor-compliance-visit',
      title: 'What really happens during a UKVI sponsor compliance visit',
      excerpt:
        'From document checks to staff interviews, we break down the compliance visit process and how to prepare your team with confidence.',
      content:
        'A UKVI compliance visit is not a formality. Officers arrive unannounced, inspect records and speak to sponsored workers, HR teams and senior leaders. Their purpose is to test whether your sponsor licence duties are being met in practice.\n\nOfficers commonly review right to work checks, contracts, payslips, attendance records, CoS assignments and evidence that each sponsored role is genuine. They may also check that reported changes were made through the Sponsor Management System within the required timescales.\n\nThe strongest preparation is continuous readiness. Keep worker files structured, maintain a reporting calendar and run regular internal checks. A mock compliance review can expose gaps before an officer finds them.\n\nIf you receive a visit, stay calm, cooperate fully and keep a record of the documents provided. Early legal and compliance support can make a significant difference to the outcome.',
      category: 'Employers',
      date: '28 October 2026',
      readTime: '8 min read',
      author: 'James Okafor',
      image: blog2,
    },
    {
      id: 'partner-visa-evidence',
      slug: 'partner-visa-evidence',
      title: 'Partner visa evidence: building a consistent story',
      excerpt:
        'Strong partner applications are not about volume - they are about consistency. A practical guide to the evidence that matters.',
      content:
        'Partner visa applications succeed when the evidence tells a clear, consistent story. Caseworkers are not looking for the thickest folder; they are looking for reliable proof that your relationship is genuine and subsisting.\n\nStart with the relationship timeline. Identify key milestones, explain any periods apart and make sure every document supports the same account. Utility bills, tenancy agreements, joint finances, travel records and messages can all help.\n\nFinancial evidence must meet the applicable requirement and be presented clearly. Accommodation evidence must show suitable, non-overcrowded housing. Any previous refusals should be addressed directly rather than ignored.\n\nQuality control matters. Check names, dates and addresses across documents, avoid unexplained gaps and provide certified translations where needed. If the relationship is genuine but the evidence is scattered, a structured index can transform the application.',
      category: 'Family',
      date: '9 October 2026',
      readTime: '7 min read',
      author: 'Meera Lal',
      image: blog3,
    },
    {
      id: 'innovator-founder-endorsement',
      slug: 'innovator-founder-endorsement',
      title: 'Innovator Founder: what endorsing bodies look for',
      excerpt:
        'Innovation, viability and scalability are the three tests every founder must pass. Here is how to evidence them clearly.',
      content:
        'The Innovator Founder route begins with endorsement, not with the visa application itself. Endorsing bodies assess whether your business is innovative, viable and scalable.\n\nInnovation means a genuinely new proposition for the UK market, not simply a new company. Viability requires evidence that the business can survive commercially: realistic financial projections, a credible route to market and a founder with relevant capability. Scalability looks at growth potential, job creation and how the business could expand beyond its first customers.\n\nA strong business plan is concise and evidence-led. It should explain the problem, the solution, the market, the competition, the operating model and the funding plan. Claims need supporting material, not just ambition.\n\nChoose an endorsing body whose sector focus matches your business. Preparation at endorsement stage pays dividends later, because the visa application depends on the endorsement remaining valid and consistent with your plans.',
      category: 'Business',
      date: '21 September 2026',
      readTime: '6 min read',
      author: 'Sarah Khan',
      image: blog1,
    },
    {
      id: 'right-to-work-checks',
      slug: 'right-to-work-checks',
      title: 'Right-to-work checks: a simple guide for HR teams',
      excerpt:
        'Avoid the most common right-to-work mistakes with a clear process for checking, recording and re-checking employees.',
      content:
        'Right to work checks protect both your business and your employees. A compliant check must be carried out before employment starts and repeated where the employee has time-limited permission.\n\nFor manual checks, use original documents from the Home Office list and keep clear dated copies. For digital checks, use the Home Office online service and retain the share code result. Avoid assumptions based on nationality or appearance; follow the prescribed process every time.\n\nRecord the date of the check, the documents reviewed and who completed it. A statutory excuse depends on evidence, not memory. Store records securely and make sure re-checks are diarised before permission expires.\n\nIf you discover a problem, act quickly. Advise the employee, take proportionate steps and seek specialist advice where needed. A consistent right to work process is one of the strongest foundations for sponsor compliance.',
      category: 'Employers',
      date: '3 September 2026',
      readTime: '5 min read',
      author: 'James Okafor',
      image: blog3,
    },
    {
      id: 'ilr-timing',
      slug: 'ilr-timing',
      title: 'When should you apply for ILR? Timing matters',
      excerpt:
        'Applying too early can waste a fee. We explain the 28-day rule, qualifying periods and how to plan your application date.',
      content:
        'Indefinite Leave to Remain applications turn on the qualifying period. Applying before you are eligible is one of the most avoidable reasons for refusal.\n\nFor many routes you can apply up to 28 days before the end of your qualifying period. Work routes, family routes and long residence each have their own rules, and the way absences are counted can affect the date you become eligible.\n\nBuild a timeline backwards from the date you expect to qualify. Confirm your visa start date, check every absence from the UK and identify when the relevant continuous residence period is complete. If you are close to the boundary, an eligibility review can save you from an expensive mistake.\n\nProcessing times vary, and you should also consider travel plans, dependants and any pending changes to the Immigration Rules. Applying on the right date, with the right evidence, is the best way to keep your settlement plans on track.',
      category: 'Citizenship',
      date: '18 August 2026',
      readTime: '6 min read',
      author: 'Meera Lal',
      image: blog2,
    },
  ],

  cta: {
    eyebrow: 'Need tailored advice?',
    title: 'Every case is different - let us look at yours',
    text: 'Articles are a starting point. A consultation gives you advice specific to your circumstances.',
    primary: { label: 'Book a consultation', to: '/contact' },
    secondary: { label: 'Visit our FAQ', to: '/faq' },
  },
};

export default blog;
