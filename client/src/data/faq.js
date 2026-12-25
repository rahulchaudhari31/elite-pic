const faq = {
  hero: {
    eyebrow: 'Help centre',
    title: 'Frequently asked questions',
    subtitle:
      'Clear answers to the questions we hear most about UK immigration, sponsor licences and working with ElitePic.',
    breadcrumb: [
      { label: 'Home', to: '/' },
      { label: 'FAQ' },
    ],
    highlights: ['General', 'Applications', 'Sponsors', 'Fees & appointments'],
    actions: [
      { label: 'Ask us a question', to: '/contact' },
      { label: 'Call our team', href: 'tel:+441217782400', variant: 'outline-light' },
    ],
  },

  aside: {
    title: 'Still have a question?',
    text: 'Our advisers are happy to help. Book a no-obligation consultation and we will point you in the right direction.',
    checks: [
      'Free initial eligibility check',
      'Response within one working day',
      'Confidential and IAA-regulated',
      'Birmingham based, nationwide support',
    ],
    button: { label: 'Book a consultation', to: '/contact' },
  },

  groups: [
    {
      title: 'General & regulation',
      icon: 'shield-check',
      items: [
        { question: 'Is ElitePic regulated?', answer: 'Yes. ElitePic is regulated by the Immigration Advice Authority (IAA). All immigration advice and services we provide meet the standards set by the regulator.' },
        { question: 'Where are you based?', answer: 'Our head office is in Birmingham. We support clients across the UK by phone, video call and email, with in-person appointments available on request.' },
        { question: 'Do you offer a free consultation?', answer: 'We offer a free initial eligibility check so you can understand your options. More detailed case advice is provided through a paid consultation or fixed-fee package.' },
        { question: 'Can you help if I live outside the UK?', answer: 'Yes. We assist clients applying from overseas and can work with you remotely throughout the process.' },
      ],
    },
    {
      title: 'Applications & process',
      icon: 'document',
      items: [
        { question: 'How long will my application take?', answer: 'Processing times depend on the route and the Home Office workload. We give you a realistic estimate at the outset and keep you updated as your case progresses.' },
        { question: 'What if I have a previous refusal?', answer: 'A previous refusal does not mean you cannot apply again. We review the decision, identify the issues and advise on the strongest route forward.' },
        { question: 'Can you guarantee my application will succeed?', answer: 'No adviser can guarantee an outcome, and you should be cautious of anyone who does. We focus on preparing the strongest possible application and giving honest advice about the risks.' },
        { question: 'Will you tell me which documents I need?', answer: 'Yes. After assessing your case we provide a tailored document checklist, so you know exactly what to provide and why.' },
        { question: 'Can you help with dependants?', answer: 'Yes. We advise on applications for partners and children and coordinate them with the main application where appropriate.' },
      ],
    },
    {
      title: 'Sponsor licences',
      icon: 'briefcase',
      items: [
        { question: 'Do you help employers apply for a sponsor licence?', answer: 'Yes. We support new licence applications, renewals, Certificate of Sponsorship assignments and ongoing compliance.' },
        { question: 'What are sponsor duties?', answer: 'Sponsors must check right to work, keep records, report changes and cooperate with the Home Office. We help you build systems that meet these duties consistently.' },
        { question: 'Can you prepare us for a compliance visit?', answer: 'Yes. Our mock audits and compliance reviews identify gaps and help you fix them before a UKVI visit.' },
        { question: 'What happens if our licence is downgraded?', answer: 'We can help you understand the reasons, build a remediation plan and take the steps needed to restore your rating where possible.' },
      ],
    },
    {
      title: 'Fees & appointments',
      icon: 'scale',
      items: [
        { question: 'How much do you charge?', answer: 'Fees depend on the type and complexity of your case. We provide a clear fixed-fee quote after your initial assessment, with no hidden extras.' },
        { question: 'Do your fees include Home Office charges?', answer: 'No. Government application fees and any related charges are separate from our professional fees. We set these out clearly in your quote.' },
        { question: 'How do I book an appointment?', answer: 'Use the contact form on this website or call 0121 778 2400. We will confirm a convenient time and let you know what to prepare.' },
        { question: 'Can appointments be held online?', answer: 'Yes. We offer video and telephone appointments as well as in-person meetings at our Birmingham office.' },
      ],
    },
  ],

  cta: {
    eyebrow: 'We are here to help',
    title: 'Could not find your answer?',
    text: 'Send us your question or book a consultation and speak to a regulated adviser.',
    primary: { label: 'Contact our team', to: '/contact' },
    secondary: { label: 'Read our blog', to: '/blog' },
  },
};

export default faq;
