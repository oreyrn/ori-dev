export interface PackageUpdateLimits {
  includedHeading: string;
  included: string[];
  excludedHeading: string;
  excluded: string[];
  rolloverNote: string;
}

export interface PricingPackage {
  id: 'starter-website' | 'website-care';
  index: string;
  name: string;
  price: string;
  billingSuffix?: string;
  paymentType: string;
  badge: string;
  isOptional: boolean;
  description: string;
  scope?: string;
  includedFeatures: string[];
  updateLimits?: PackageUpdateLimits;
  additionalInfo: Array<{
    label?: string;
    text: string;
  }>;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface PricingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STARTER_WEBSITE_PACKAGE: PricingPackage = {
  id: 'starter-website',
  index: '01',
  name: 'Starter Website',
  price: 'R700',
  paymentType: 'Once-off development fee',
  badge: 'Entry-level',
  isOptional: false,
  description:
    'A professional, custom-designed single-page website for businesses looking to establish or improve their online presence.',
  scope:
    "One page containing up to 5 sections, selected according to the business's needs (e.g. Hero, Services, Gallery, About and Contact).",
  includedFeatures: [
    'Custom-designed single-page website.',
    'Mobile and desktop responsiveness.',
    'Business contact information and WhatsApp integration.',
    'Website deployment and hosting setup on Cloudflare Pages.',
    'Google-ready foundations, including page titles, meta descriptions and mobile optimisation.',
    'One round of consolidated feedback within 7 days of delivering the website preview link.',
  ],
  additionalInfo: [
    {
      label: 'Domain registration',
      text: 'Charged separately at an annual rate depending on the selected domain extension.',
    },
    {
      label: 'Maintenance',
      text: 'Not included. Additional changes and revision rounds are quoted separately.',
    },
  ],
  ctaLabel: 'Enquire about Starter Website',
  whatsappMessage:
    "Hi ORI DEV, I'm interested in the Starter Website package (R700 once-off development fee). I'd like to discuss my business requirements.",
};

export const WEBSITE_CARE_PACKAGE: PricingPackage = {
  id: 'website-care',
  index: '02',
  name: 'Website Care',
  price: 'R150',
  billingSuffix: '/month',
  paymentType: 'Recurring monthly fee',
  badge: 'Optional add-on',
  isOptional: true,
  description:
    'Ongoing basic website maintenance for businesses that want their website kept up to date and functioning properly.',
  includedFeatures: [
    'Basic website maintenance.',
    'Monthly uptime, link and WhatsApp button functionality checks.',
    'Up to 2 minor content updates per month.',
    'Technical assistance.',
    'Annual domain renewal reminders.',
  ],
  updateLimits: {
    includedHeading: 'Minor updates include',
    included: [
      'Text and copy changes.',
      'Updating business prices and operating hours.',
      'Replacing existing photographs or images.',
    ],
    excludedHeading: 'Minor updates do not include',
    excluded: [
      'Redesigning existing sections.',
      'Creating additional pages.',
      'Major layout changes.',
      'New functionality or feature development.',
    ],
    rolloverNote: 'Unused monthly updates do not roll over.',
  },
  additionalInfo: [
    {
      text: 'Domain registration and renewal remain separate annual expenses.',
    },
    {
      text: 'Website Care is an optional service and is not required to purchase the Starter Website package.',
    },
  ],
  ctaLabel: 'Enquire about Website Care',
  whatsappMessage:
    "Hi ORI DEV, I'd like to enquire about the optional Website Care add-on (R150/month).",
};

export const PRICING_PACKAGES: PricingPackage[] = [
  STARTER_WEBSITE_PACKAGE,
  WEBSITE_CARE_PACKAGE,
];

export const CARE_CANCELLATION_POLICY: string[] = [
  'Website Care is an optional recurring monthly service.',
  'Clients may cancel their Website Care subscription at any time.',
  'Once cancelled, the client will no longer receive ongoing maintenance, monthly functionality checks, technical assistance or included content updates.',
  'Any unused monthly content updates are forfeited upon cancellation.',
  'The website itself will remain hosted on Cloudflare Pages, and cancellation of Website Care will not automatically take the website offline.',
  'The client remains responsible for annual domain registration and renewal fees.',
  'Any future website changes, updates or technical work requested after cancellation will be quoted and charged separately.',
];

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    id: 'r700-recurring',
    question: 'Is the R700 payment recurring?',
    answer:
      'No. The R700 is a once-off website development fee. It covers the design, development and initial deployment of your website. Ongoing maintenance is optional.',
  },
  {
    id: 'monthly-hosting-fees',
    question: 'Are there monthly hosting fees?',
    answer:
      'Your website is hosted using Cloudflare Pages, so there is no separate monthly server hosting charge included in the Website Care package. Website Care covers ongoing checks, technical assistance and minor content updates.',
  },
  {
    id: 'minor-content-update',
    question: 'What counts as a minor content update?',
    answer:
      'Minor updates include changing existing text, prices, operating hours and replacing existing images. Redesigning sections, adding pages and implementing new functionality are not included.',
  },
  {
    id: 'website-care-required',
    question: 'Do I have to purchase Website Care?',
    answer:
      'No. Website Care is completely optional. You can purchase the Starter Website independently and request additional changes when needed.',
  },
  {
    id: 'domain-included',
    question: 'Is the domain included in the R700?',
    answer:
      'No. A custom domain is registered and renewed separately at an annual cost depending on the domain extension.',
  },
  {
    id: 'cancel-website-care',
    question: 'What happens if I cancel Website Care?',
    answer:
      'You can cancel Website Care at any time. Your website will remain online, but ongoing maintenance, functionality checks and included content updates will stop. Any future changes or maintenance requests will be quoted separately. Your annual domain renewal remains your responsibility.',
  },
];
