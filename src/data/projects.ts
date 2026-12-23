export type ProjectCategory =
  | 'All'
  | 'Automotive'
  | 'Food and drink'
  | 'Beauty'
  | 'Education';

export interface ProjectScreenshot {
  src: string;
  label: string;
  view: 'desktop' | 'mobile' | 'detail';
  alt: string;
  sourceFilename: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  liveUrl: string;
  hostname: string;
  projectType: 'Independent concept';
  layoutHint: 'featured' | 'wide' | 'tall';
  stageTint: string;
  summary: string;
  overview: string;
  observedFeatures: string[];
  visualNotes: string;
  primaryImage: string;
  primaryAlt: string;
  /** Optional paired mobile preview overlaid on featured or paired rows */
  pairedMobileImage?: string;
  pairedMobileAlt?: string;
  /** Controls whether the main card preview slowly scrolls on hover */
  scrollShift?: string;
  screenshots: ProjectScreenshot[];
}

export const BUSINESS = {
  name: 'ORI DEV',
  descriptor: 'Web Architecture',
  owner: 'Orearabetse Setaka',
  whatsappDisplay: '069 420 8878',
  whatsappNumber: '27694208878',
  location: 'South Africa',
  defaultWhatsAppMessage:
    "Hi ORI DEV, I'm interested in getting a website for my business. I'd like to discuss my requirements.",
  honestyNote:
    'These demos are independent concepts created by ORI DEV. The featured businesses have not commissioned or endorsed them.',
};

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All',
  'Automotive',
  'Food and drink',
  'Beauty',
  'Education',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'street-spec',
    index: '01',
    name: 'Street Spec Detailing',
    category: 'Automotive',
    categoryLabel: 'Mobile car detailing',
    liveUrl: 'https://street-spec-mk-2.oreyrn.workers.dev',
    hostname: 'street-spec-mk-2.oreyrn.workers.dev',
    projectType: 'Independent concept',
    layoutHint: 'featured',
    stageTint: '#EAECEB',
    summary:
      'Interactive call-out fee estimator, vehicle-size pricelist tabs, monthly maintenance plans, and driveway reels.',
    overview:
      'Built as an independent website concept for a mobile detailing operator. It focuses on answering the questions drivers ask before messaging: how far you travel, what each package includes, and how to book straight from a phone.',
    observedFeatures: [
      'Interactive distance slider with live call-out fee estimate',
      'Vehicle-size pricelist toggle (Hatch/Sedan vs SUV/Bakkie) with checklists',
      'Monthly maintenance plan comparisons and on-site reel strip',
      'Sticky mobile bar for quick booking, WhatsApp, or calling',
    ],
    visualNotes:
      'Dark charcoal canvas with crisp cyan highlights and condensed italic headlines, contrasted sharply against ORI DEV’s neutral paper stage.',
    primaryImage: '/assets/projects/street-spec-hero.jpg',
    primaryAlt:
      'Street Spec Detailing website demonstration showing a dark hero banner, booking buttons, and a freshly detailed Audi A1.',
    pairedMobileImage: '/assets/projects/street-spec-slider-crop.jpg',
    pairedMobileAlt:
      'Mobile view of the Street Spec Detailing interactive distance slider estimating a call-out fee.',
    scrollShift: '-16%',
    screenshots: [
      {
        src: '/assets/projects/street-spec-hero.jpg',
        label: 'Hero view',
        view: 'desktop',
        alt: 'Street Spec Detailing hero section with headline, booking actions, and vehicle photograph.',
        sourceFilename: 'Screenshot_20261221_182419_Chrome_35fbf3b2.jpg',
      },
      {
        src: '/assets/projects/street-spec-estimator.jpg',
        label: 'Estimator & pricelist',
        view: 'detail',
        alt: 'Street Spec Detailing call-out distance calculator and tabbed package pricelist.',
        sourceFilename: 'Screenshot_20261221_182427_Chrome_bc91fac3.jpg',
      },
      {
        src: '/assets/projects/street-spec-reels.jpg',
        label: 'Reels & feedback',
        view: 'detail',
        alt: 'Street Spec Detailing on-site video reel previews and layout for customer feedback.',
        sourceFilename: 'Screenshot_20261221_182452_Chrome_9905c9d2.jpg',
      },
      {
        src: '/assets/projects/street-spec-mobile.jpg',
        label: 'Mobile slider',
        view: 'mobile',
        alt: 'Mobile view showing the distance-from-base slider and sticky booking bar.',
        sourceFilename: 'Screenshot_20261221_182339_Chrome_e7ea0cd0.jpg',
      },
    ],
  },
  {
    id: 'cafe-creative',
    index: '02',
    name: 'Café @ Creative',
    category: 'Food and drink',
    categoryLabel: 'Café and restaurant',
    liveUrl: 'https://cafe-creative.oreyrn.workers.dev',
    hostname: 'cafe-creative.oreyrn.workers.dev',
    projectType: 'Independent concept',
    layoutHint: 'wide',
    stageTint: '#EFECE5',
    summary:
      'Filterable all-day menu with search and vegetarian markers, kitchen photography, opening hours, and directions.',
    overview:
      'An independent demonstration designed for a neighbourhood café. Visitors see real plates, opening times, and menu prices right away without digging through a PDF download.',
    observedFeatures: [
      'Category-filtered menu with instant search and vegetarian toggle',
      'Straight-from-the-kitchen food and garden patio photography',
      'Clear Rand pricing, hours, address, and directions link',
      'Dedicated sweet treats and group platter showcase',
    ],
    visualNotes:
      'Warm beige and matte charcoal paired with script eyebrow labels and a restrained hot-pink accent.',
    primaryImage: '/assets/projects/cafe-hero.jpg',
    primaryAlt:
      'Café @ Creative website demonstration showing the charcoal hero section, soft-serve cones, and opening hours strip.',
    scrollShift: '-18%',
    screenshots: [
      {
        src: '/assets/projects/cafe-hero.jpg',
        label: 'Hero view',
        view: 'desktop',
        alt: 'Café @ Creative hero section featuring soft-serve cones outside the storefront and hours.',
        sourceFilename: 'Screenshot_20261221_183148_Chrome_a001a46e.jpg',
      },
      {
        src: '/assets/projects/cafe-menu.jpg',
        label: 'Menu & search',
        view: 'detail',
        alt: 'Café @ Creative interactive menu with category tabs, search input, vegetarian toggle, and breakfast pricing.',
        sourceFilename: 'Screenshot_20261221_183220_Chrome_41a3bd37.jpg',
      },
      {
        src: '/assets/projects/cafe-plates.jpg',
        label: 'Kitchen gallery',
        view: 'detail',
        alt: 'Café @ Creative eggs Benedict and breakfast plate photography.',
        sourceFilename: 'Screenshot_20261221_183159_Chrome_6b200122.jpg',
      },
      {
        src: '/assets/projects/cafe-gallery.jpg',
        label: 'Full photo wall',
        view: 'detail',
        alt: 'Café @ Creative filterable gallery of dishes, cakes, coffee, and outdoor patio.',
        sourceFilename: 'Screenshot_20261221_183256_Chrome_72e889b0.jpg',
      },
    ],
  },
  {
    id: 'alberton-driving-school',
    index: '03',
    name: 'Alberton Driving School',
    category: 'Education',
    categoryLabel: 'Driving school',
    liveUrl: 'https://alberton-driving-school.oreyrn.workers.dev',
    hostname: 'alberton-driving-school.oreyrn.workers.dev',
    projectType: 'Independent concept',
    layoutHint: 'tall',
    stageTint: '#EFECE7',
    summary:
      'Three-step licence path, interactive training-yard bay schematic, branch hours table, and WhatsApp enquiry builder.',
    overview:
      'Built as an independent concept showing how a multi-branch training business can explain licence codes, yard practice bays, and operating hours plainly for first-time learners.',
    observedFeatures: [
      'Three-step progression from learner’s preparation to driving test',
      'Interactive schematic bay layout showing K53 manoeuvre areas',
      'Real fleet and yard photo grid filterable by licence code',
      'Multi-branch operating hours table and WhatsApp-ready enquiry form',
    ],
    visualNotes:
      'Structured white, ink black, red, and yellow palette with heavy uppercase display headings for instant legibility.',
    primaryImage: '/assets/projects/alberton-hero.jpg',
    primaryAlt:
      'Alberton Driving School website demonstration showing the bold hero header, training yard fleet photo, and branch summary.',
    pairedMobileImage: '/assets/projects/alberton-mobile.jpg',
    pairedMobileAlt:
      'Mobile view of the Alberton Driving School private training yard bay selector.',
    scrollShift: '0%',
    screenshots: [
      {
        src: '/assets/projects/alberton-hero.jpg',
        label: 'Hero view',
        view: 'desktop',
        alt: 'Alberton Driving School hero banner with learner test CTA and training vehicles.',
        sourceFilename: 'Screenshot_20261221_182808_Chrome_8bba3a6a.jpg',
      },
      {
        src: '/assets/projects/alberton-yard.jpg',
        label: 'Bay schematic',
        view: 'detail',
        alt: 'Interactive schematic layout of training yard bays B1 through B5.',
        sourceFilename: 'Screenshot_20261221_182920_Chrome_8d444cb2.jpg',
      },
      {
        src: '/assets/projects/alberton-fleet.jpg',
        label: 'Steps & fleet',
        view: 'detail',
        alt: 'Three-step licence explanation and filterable training vehicle gallery.',
        sourceFilename: 'Screenshot_20261221_182931_Chrome_3d382b2d.jpg',
      },
      {
        src: '/assets/projects/alberton-branches.jpg',
        label: 'Branches & hours',
        view: 'detail',
        alt: 'Branch addresses, weekly operating hours table, and booking enquiry form.',
        sourceFilename: 'Screenshot_20261221_183011_Chrome_cd518b6e.jpg',
      },
      {
        src: '/assets/projects/alberton-mobile.jpg',
        label: 'Mobile view',
        view: 'mobile',
        alt: 'Mobile view of the training yard bay list with sticky call and booking buttons.',
        sourceFilename: 'Screenshot_20261221_182752_Chrome_b069f421.jpg',
      },
    ],
  },
  {
    id: 'anisas-salon',
    index: '04',
    name: "Anisa's Hair, Nail & Beauty Salon",
    category: 'Beauty',
    categoryLabel: 'Salon',
    liveUrl: 'https://anisas-salon.oreyrn.workers.dev',
    hostname: 'anisas-salon.oreyrn.workers.dev',
    projectType: 'Independent concept',
    layoutHint: 'tall',
    stageTint: '#F2ECEF',
    summary:
      'Close-up nail-work gallery organised by specialist, seasonal specials, clear weekly hours, and WhatsApp booking flow.',
    overview:
      'An independent concept for a neighbourhood beauty studio. It keeps the layout uncluttered so real nail and hair work carries the first impression, followed directly by hours and booking.',
    observedFeatures: [
      'Clean above-the-fold hero with studio location and booking actions',
      'Specialist-attributed nail bar gallery with category filtering',
      'Weekly opening hours table highlighting the current day',
      'Structured booking enquiry builder that prepares a WhatsApp message',
    ],
    visualNotes:
      'Crisp white canvas with black primary actions and delicate pink studio highlights letting photography lead.',
    primaryImage: '/assets/projects/anisa-hero.jpg',
    primaryAlt:
      "Anisa's Hair, Nail & Beauty Salon website demonstration displaying floral stiletto nail art and opening hours summary.",
    scrollShift: '-22%',
    screenshots: [
      {
        src: '/assets/projects/anisa-hero.jpg',
        label: 'Hero view',
        view: 'desktop',
        alt: "Anisa's Salon hero layout with nail art photography and studio quick details.",
        sourceFilename: 'Screenshot_20261221_182531_Chrome_a520a880.jpg',
      },
      {
        src: '/assets/projects/anisa-specialists.jpg',
        label: 'Specialist gallery',
        view: 'detail',
        alt: 'Gallery cards organised by nail specialists and recent salon sets.',
        sourceFilename: 'Screenshot_20261221_182552_Chrome_c10b17ff.jpg',
      },
      {
        src: '/assets/projects/anisa-hours.jpg',
        label: 'Hours & enquiry',
        view: 'detail',
        alt: 'Seasonal specials panel, full weekly opening hours, and booking enquiry form.',
        sourceFilename: 'Screenshot_20261221_182609_Chrome_c5238ba4.jpg',
      },
      {
        src: '/assets/projects/anisa-mobile.jpg',
        label: 'Mobile view',
        view: 'mobile',
        alt: 'Mobile hero layout with sticky call, WhatsApp, and directions actions.',
        sourceFilename: 'Screenshot_20261221_182624_Chrome_62a8302b.jpg',
      },
    ],
  },
  {
    id: 'the-beauty-edit',
    index: '05',
    name: 'The Beauty Edit',
    category: 'Beauty',
    categoryLabel: 'Beauty studio',
    liveUrl: 'https://the-beauty-edits.oreyrn.workers.dev',
    hostname: 'the-beauty-edits.oreyrn.workers.dev',
    projectType: 'Independent concept',
    layoutHint: 'wide',
    stageTint: '#F4ECEF',
    summary:
      'Categorised service and Rand price list, filterable appointment portfolio, clear deposit policy, and direct booking.',
    overview:
      'An independent demonstration for a boutique beauty studio that takes bookings via direct message. Every policy, deposit rule, and treatment rate is clearly stated upfront.',
    observedFeatures: [
      'Tabbed service and price list covering seven treatment categories',
      'Filterable studio portfolio showcasing recent close-up work',
      'Plain-language deposit and cancellation policy section',
      'Instagram-led direct booking action pinned on mobile',
    ],
    visualNotes:
      'Soft blush pink and deep burgundy pairing with editorial serif headings tailored specifically to the studio’s identity.',
    primaryImage: '/assets/projects/beauty-hero.jpg',
    primaryAlt:
      'The Beauty Edit website demonstration featuring blush pink background, burgundy serif typography, and appointment CTA.',
    pairedMobileImage: '/assets/projects/beauty-policy.jpg',
    pairedMobileAlt:
      'Mobile view of The Beauty Edit deposit policy screen with clear icon-paired rules.',
    scrollShift: '0%',
    screenshots: [
      {
        src: '/assets/projects/beauty-hero.jpg',
        label: 'Hero view',
        view: 'desktop',
        alt: 'The Beauty Edit hero banner with appointment button and studio overview.',
        sourceFilename: 'Screenshot_20261221_182138_Chrome_71c3cf03.jpg',
      },
      {
        src: '/assets/projects/beauty-menu.jpg',
        label: 'Services & pricing',
        view: 'detail',
        alt: 'Categorised beauty services and Rand price list tabs.',
        sourceFilename: 'Screenshot_20261221_182138_Chrome_71c3cf03.jpg',
      },
      {
        src: '/assets/projects/beauty-gallery.jpg',
        label: 'Studio portfolio',
        view: 'detail',
        alt: 'Filterable gallery of studio makeup, nail, lash, and brow work.',
        sourceFilename: 'Screenshot_20261221_182144_Chrome_eaf982b2.jpg',
      },
      {
        src: '/assets/projects/beauty-policy.jpg',
        label: 'Deposit policy',
        view: 'mobile',
        alt: 'Mobile view of the booking deposit and cancellation policy screen.',
        sourceFilename: 'Screenshot_20261221_182247_Chrome_135d94e1.jpg',
      },
    ],
  },
  {
    id: 'autocare-workshop',
    index: '06',
    name: 'AutoCare Workshop',
    category: 'Automotive',
    categoryLabel: 'Mechanic workshop',
    liveUrl: 'https://autocare-workshop.oreyrn.workers.dev',
    hostname: 'autocare-workshop.oreyrn.workers.dev',
    projectType: 'Independent concept',
    layoutHint: 'wide',
    stageTint: '#EAECEF',
    summary:
      'Service accordion with checklists, straight-up worn-part photography, workshop process band, and one-tap call or directions.',
    overview:
      'An independent demonstration built around trust in mechanical work. Instead of stock photos, it leads with real workshop photography, plain explanations of faults, and obscured customer number plates.',
    observedFeatures: [
      'Numbered service accordion detailing what gets inspected per job',
      'Side-by-side worn vs replacement part reporting photos',
      'Clear three-step workshop process from diagnosis to sign-off',
      'One-tap calling and directions pinned on mobile screens',
    ],
    visualNotes:
      'Deep navy and safety orange with diagonal section transitions communicating dependability and hands-on craft.',
    primaryImage: '/assets/projects/autocare-hero.jpg',
    primaryAlt:
      'AutoCare Workshop website demonstration showing the navy and orange hero section above an engine diagnostics photograph.',
    scrollShift: '-24%',
    screenshots: [
      {
        src: '/assets/projects/autocare-hero.jpg',
        label: 'Hero & diagnostics',
        view: 'desktop',
        alt: 'AutoCare Workshop hero banner and vehicle engine diagnostics section.',
        sourceFilename: 'Screenshot_20261221_181800_Chrome_fe57913c.jpg',
      },
      {
        src: '/assets/projects/autocare-work.jpg',
        label: 'Worn parts & process',
        view: 'detail',
        alt: 'AutoCare Workshop worn-part comparison photos and three-step workshop process.',
        sourceFilename: 'Screenshot_20261221_181815_Chrome_1b15a493.jpg',
      },
      {
        src: '/assets/projects/autocare-mobile.jpg',
        label: 'Mobile view',
        view: 'mobile',
        alt: 'Mobile hero layout with sticky call and directions bar.',
        sourceFilename: 'Screenshot_20261221_181714_Chrome_6dfbe32e.jpg',
      },
    ],
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  glossary: string;
  included: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Website development',
    summary:
      'We design and build a website around your actual business — your services, pricing or menus, opening hours, photos, and how customers reach you. Every layout is planned to read clearly on a phone first and look sharp on a desktop.',
    glossary:
      'Tailored layout: built from scratch around what your customers actually look for, not forced into a stiff template.',
    included: [
      'Responsive design across phone, tablet, and desktop',
      'Clear presentation of services, information, and contact paths',
      'WhatsApp and enquiry paths tailored to your business',
      'Built to reflect your own brand colours, tone, and photos',
    ],
  },
  {
    index: '02',
    title: 'Website hosting',
    summary:
      'Once your website is ready, it needs a reliable home online. We handle hosting as part of an ongoing arrangement so you never have to deal with server dashboards, renewals, or technical setup yourself.',
    glossary:
      'Hosting: where your website lives on the internet so customers can find and open it anytime.',
    included: [
      'Website setup and ongoing online hosting arrangement',
      'Domain connection assistance when you have a domain ready',
      'Plain-language support instead of technical jargon',
    ],
  },
  {
    index: '03',
    title: 'Website maintenance',
    summary:
      'Businesses change — hours shift, menus update, new photos come in, and services grow. We stick around after launch to make updates and keep your website tidy, accurate, and working properly.',
    glossary:
      'Maintenance: looking after your site after launch so your details stay current for customers.',
    included: [
      'Routine text, hours, service, and image updates',
      'Ongoing upkeep and layout checks as browsers change',
      'A direct person to message on WhatsApp when you need help',
    ],
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Initial chat',
    description:
      'Message us on WhatsApp or send an enquiry. We learn about your business, what customers ask you most, and what the site needs to do.',
  },
  {
    index: '02',
    title: 'Plan & design',
    description:
      'We organise your content, plan each section, and set a visual direction that fits your business rather than looking like everyone else.',
  },
  {
    index: '03',
    title: 'Build & refine',
    description:
      'We build the website, check how it reads on real phone and desktop screens, and share previews so you can request adjustments.',
  },
  {
    index: '04',
    title: 'Launch',
    description:
      'Once you are happy, we put the website live so customers can browse your work, find your details, and message you directly.',
  },
  {
    index: '05',
    title: 'Ongoing care',
    description:
      'Where agreed, we look after hosting and updates so your online home stays accurate as your business grows.',
  },
];

export const VALUE_POINTS = [
  {
    title: 'Designed around your business',
    description:
      'Every one of our six demonstrations looks completely different because a salon, a workshop, and a café have different customers.',
  },
  {
    title: 'Clear on a phone first',
    description:
      'Most local customers find you from their phone. Key details, pricing, and contact options are readable without pinching or zooming.',
  },
  {
    title: 'Plain language, no guesswork',
    description:
      'We explain what you get and what happens next in everyday English, with honest notes about what is included and what is quoted.',
  },
  {
    title: 'Someone to look after it',
    description:
      'You are not handed a website and left alone. Hosting and maintenance keep one dependable contact on WhatsApp after launch.',
  },
];

export interface AssetInventoryRecord {
  filename: string;
  category: string;
  usage: string;
  incorporated: boolean;
}

export const ASSET_INVENTORY: AssetInventoryRecord[] = [
  {
    filename: '1797867862444_bdfe0d5d.png',
    category: 'Primary brand identity',
    usage: 'Source for Ink and reversed Paper lockups, standalone circular symbol, and favicons',
    incorporated: true,
  },
  {
    filename: 'desired-brand-style-logo_12a1fbaf.jpg',
    category: 'Primary brand identity (reference)',
    usage: 'Off-white ground reference matched to Paper (#FAF8F3)',
    incorporated: false,
  },
  {
    filename: 'Screenshot_20261221_182419_Chrome_35fbf3b2.jpg',
    category: 'Portfolio project 01 — Street Spec Detailing',
    usage: 'Cropped hero preview & detail modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_182339_Chrome_e7ea0cd0.jpg',
    category: 'Portfolio project 01 — Street Spec Detailing',
    usage: 'Paired mobile call-out fee slider preview & modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_183148_Chrome_a001a46e.jpg',
    category: 'Portfolio project 02 — Café @ Creative',
    usage: 'Cropped hero preview & detail modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_183220_Chrome_41a3bd37.jpg',
    category: 'Portfolio project 02 — Café @ Creative',
    usage: 'Hero collage crop & menu detail view',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_182808_Chrome_8bba3a6a.jpg',
    category: 'Portfolio project 03 — Alberton Driving School',
    usage: 'Cropped hero preview & detail modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_182752_Chrome_b069f421.jpg',
    category: 'Portfolio project 03 — Alberton Driving School',
    usage: 'Paired mobile bay-layout preview & modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_182531_Chrome_a520a880.jpg',
    category: "Portfolio project 04 — Anisa's Salon",
    usage: 'Cropped hero preview & detail modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_182138_Chrome_71c3cf03.jpg',
    category: 'Portfolio project 05 — The Beauty Edit',
    usage: 'Cropped hero preview & services/pricing modal view',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_182247_Chrome_135d94e1.jpg',
    category: 'Portfolio project 05 — The Beauty Edit',
    usage: 'Paired mobile deposit-policy preview & modal',
    incorporated: true,
  },
  {
    filename: 'Screenshot_20261221_181800_Chrome_fe57913c.jpg',
    category: 'Portfolio project 06 — AutoCare Workshop',
    usage: 'Cropped hero & diagnostics preview & modal',
    incorporated: true,
  },
];
