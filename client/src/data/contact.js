const contact = {
  hero: {
    eyebrow: 'Contact',
    title: 'Let us talk about your case',
    subtitle:
      'Tell us where you are and where you want to be. Our IAA-regulated team will explain your options clearly and honestly.',
    breadcrumb: [
      { label: 'Home', to: '/' },
      { label: 'Contact' },
    ],
    highlights: ['Free eligibility check', 'Response within 24 hours', 'Birmingham & nationwide'],
    actions: [
      { label: 'Call 0121 778 2400', href: 'tel:+441217782400' },
      {
        label: 'Email our team',
        href: 'mailto:immigration@elitepic.co.uk',
        variant: 'outline-light',
      },
    ],
  },

  methods: [
    {
      icon: 'phone',
      title: 'Call us',
      text: 'Speak to our team Monday to Friday, 9:00am to 6:00pm.',
      link: { label: '0121 778 2400', href: 'tel:+441217782400' },
    },
    {
      icon: 'mail',
      title: 'Email us',
      text: 'Send us the details and we will reply within one working day.',
      link: {
        label: 'immigration@elitepic.co.uk',
        href: 'mailto:immigration@elitepic.co.uk',
      },
    },
    {
      icon: 'map-pin',
      title: 'Visit our office',
      text: 'Unit 1, 1204B Stratford Road, Birmingham B28 8HN. Appointments recommended.',
      link: {
        label: 'Get directions',
        href: 'https://www.google.com/maps/search/?api=1&query=1204B+Stratford+Road+Birmingham+B28+8HN',
      },
    },
    {
      icon: 'clock',
      title: 'Opening hours',
      text: 'Monday to Friday: 9:00am – 6:00pm. Saturday: by appointment.',
      link: null,
    },
  ],

  offices: [
    {
      city: 'Birmingham',
      tag: 'Head office',
      address: 'Unit 1, 1204B Stratford Road, Birmingham B28 8HN',
      phone: '0121 778 2400',
      email: 'immigration@elitepic.co.uk',
      hours: 'Mon–Fri, 9:00am – 6:00pm',
    },
    {
      city: 'Nationwide',
      tag: 'Remote appointments',
      address: 'Telephone and video consultations across the UK',
      phone: '0121 778 2400',
      email: 'immigration@elitepic.co.uk',
      hours: 'Mon–Fri, 9:00am – 6:00pm',
    },
  ],

  map: {
    eyebrow: 'Find us',
    title: 'Our Birmingham office',
    text: 'Unit 1, 1204B Stratford Road, Birmingham B28 8HN. Appointments are recommended.',
    src: 'https://www.google.com/maps?q=1204B%20Stratford%20Road%2C%20Birmingham%2C%20B28%208HN&output=embed',
    label: 'Map showing the ElitePic Birmingham office',
  },

  form: {
    eyebrow: 'Send an enquiry',
    title: 'Book a consultation',
    text:
      'Complete the form below and a member of our team will get back to you within one working day. Fields marked with * are required.',
    services: [
      'British Citizenship',
      'Indefinite Leave to Remain',
      'Innovator Founder',
      'Partner & Family',
      'Visit Visa',
      'Certificate of Sponsorship',
      'Sponsor Compliance / Consultancy',
      'Compliance Review',
      'Sponsor Training',
      'Something else',
    ],
    heardFrom: ['Google search', 'Recommendation', 'Social media', 'Existing client', 'Event or webinar', 'Other'],
    note:
      'By submitting this form you agree to be contacted about your enquiry. We will never share your details with third parties. This form does not create a solicitor–client relationship.',
  },

  reassurance: {
    title: 'What happens next',
    items: [
      'We review your enquiry and confirm the best adviser for your case.',
      'We contact you within one working day to arrange a consultation.',
      'You receive a clear eligibility assessment and fixed-fee quote.',
      'You decide whether to proceed — with no pressure and no obligation.',
    ],
  },
};

export default contact;
