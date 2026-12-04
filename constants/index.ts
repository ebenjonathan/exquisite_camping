// =====================================================================
// EXQUISITE CAMPING ZW — SITE CONTENT
// Source: content/exquisite-camping-website-content.md
// Anything marked "CONFIRM" is unverified and is deliberately worded as
// indicative / subject to confirmation on the site.
// =====================================================================

import type { PhotoKey } from '@/lib/photos';

// BUSINESS
export const BUSINESS = {
  name: 'Exquisite Camping ZW',
  tagline: 'Relax. Explore. Enjoy.',
  location: 'Harare, Zimbabwe',
  whatsappDisplay: '+263 77 962 9600',
  whatsappNumber: '263779629600', // international format for wa.me links
  instagram: 'https://www.instagram.com/exquisite_camping/',
  facebook: 'https://www.facebook.com/p/Exquisite-Camping-ZW-61579000323473/',
  email: 'info@exquisitecamping.co.zw', // confirmed by the business, December 2026
};

// IMAGES — supplied Exquisite Camping photography (see lib/photos.ts)
export const IMAGES: Record<string, PhotoKey> = {
  experienceGlamping: 'ec-winter',
  experienceOccasions: 'ec-valentines-details',
  locations: 'ec-group',
};

// LOGOS — supplied files in /public.
// Note: despite the file names, logo-inverse-208x46 has a DARK tagline (for light
// backgrounds) and logo-default-208x46 has a PALE tagline (for dark backgrounds).
export const LOGOS = {
  headerOnLight: { src: '/logo-inverse-208x46.png', width: 208, height: 46 },
  headerOnDark: { src: '/logo-default-208x46.png', width: 208, height: 46 },
  stackedOnLight: { src: '/ec_logo-06.png', width: 790, height: 346 },
  stackedOnDark: { src: '/ec_logo-04.png', width: 790, height: 346 },
  badge: { src: '/ec_logo-02.png', width: 250, height: 250 },
  favicon: '/favicon-07.png',
  social: { src: '/ec_logo-05.png', width: 790, height: 346 },
};

// WHATSAPP
export const whatsappLink = (message?: string) =>
  `https://wa.me/${BUSINESS.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ''
  }`;

export const packageEnquiryMessage = (packageName: string) =>
  `Hello Exquisite Camping,\n\nI would like to enquire about the ${packageName} package.\n\nPlease confirm availability and the next steps. Thank you.`;

export const GENERAL_ENQUIRY_MESSAGE =
  'Hello Exquisite Camping,\n\nI would like to enquire about a booking. Please share your availability and the next steps. Thank you.';

// NAVIGATION
// Primary links appear in the header; secondary links sit under "More" on
// desktop and are listed in full in the mobile menu and footer.
export const NAV_LINKS = [
  { href: '/experiences', key: 'experiences', label: 'Experiences' },
  { href: '/packages', key: 'packages', label: 'Packages & Pricing' },
  { href: '/build-your-experience', key: 'builder', label: 'Build Your Own' },
  { href: '/locations', key: 'locations', label: 'Locations' },
  { href: '/gallery', key: 'gallery', label: 'Gallery' },
  { href: '/blog', key: 'journal', label: 'Journal' },
];

export const NAV_SECONDARY = [
  { href: '/about', key: 'about', label: 'About Us' },
  { href: '/faqs', key: 'faqs', label: 'FAQs' },
  { href: '/policies', key: 'policies', label: 'Policies' },
  { href: '/contact', key: 'contact', label: 'Contact' },
];

// CAMP (EXPERIENCES) SECTION
export const EXPERIENCES = [
  {
    key: 'glamping',
    image: IMAGES.experienceGlamping,
    title: 'Luxury Glamping',
    subtitle: 'Fully set-up tents, bedding, lighting & furniture',
    highlight: 'From $50 per tent',
  },
  {
    key: 'occasions',
    image: IMAGES.experienceOccasions,
    title: 'Romance & Celebrations',
    subtitle: 'Proposals, anniversaries, birthdays & picnics',
    highlight: 'Occasion setups from $80',
  },
];

// PACKAGES
export type Package = {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  audience: string;
  description: string;
  inclusionsLabel?: string;
  inclusions?: string[];
  note?: string;
  featured?: boolean;
  image: PhotoKey;
  imageAlt?: string;
};

export const PACKAGES: Package[] = [
  {
    id: 'basic-glamping',
    image: 'ec-spring',
    name: 'Basic Glamping',
    price: '$50',
    priceNote: 'per tent',
    audience: 'Couples & friends · 2 people per tent',
    description:
      'A prepared glamping setup for a comfortable night or day outdoors, without bringing and arranging the equipment yourself.',
    inclusionsLabel: 'A standard setup typically includes',
    inclusions: [
      'Fully set-up tent',
      'Bed and bedding',
      'Small lamps',
      'Foldable chairs & coffee table',
      'Bottle of wine and glasses',
      'Candies and marshmallows',
      'Family board games',
    ],
    note: 'Exact inclusions are confirmed when you book.',
    featured: true,
  },
  {
    id: 'glamping-with-picnic',
    image: 'ec-summertime',
    name: 'Glamping with Picnic',
    price: '$60',
    priceNote: 'per tent',
    audience: 'Couples, friends & date days',
    description:
      'A glamping setup combined with a styled picnic experience.',
    note: 'Ask us for the current picnic menu and treats.',
  },
  {
    id: 'group-setup',
    image: 'ec-summer',
    name: 'Group Setup',
    price: '$50',
    priceNote: 'per tent',
    audience: 'Friends & group gatherings',
    description:
      'Glamping for groups, with multiple tents arranged to suit your group size, venue and availability.',
    note: 'Tell us your group size and number of tents and we will confirm the arrangement.',
  },
  {
    id: 'family-setup',
    image: 'ec-blue',
    name: 'Family Setup',
    price: '$80',
    audience: 'Families · up to 5 people',
    description:
      'A family-oriented setup designed for a shared outdoor experience.',
    note: 'Tent configuration and bedding are confirmed when you book.',
  },
  {
    id: 'anniversary-setup',
    image: 'ec-valentines',
    name: 'Anniversary Setup',
    price: '$80',
    audience: 'Couples & anniversaries',
    description:
      'A romantic outdoor setup for couples celebrating an anniversary or a special moment together.',
    inclusionsLabel: 'Includes',
    inclusions: ['Styled setup', 'Wine', 'Snacks'],
  },
  {
    id: 'birthday-setup',
    image: 'ec-pink',
    name: 'Birthday Setup',
    price: '$100',
    audience: 'Birthday celebrations',
    description: 'A customised birthday experience with a decorated setup.',
    inclusionsLabel: 'Includes',
    inclusions: ['Décor', 'Cake', 'Snacks'],
    note: 'Ask us about personalisation options and any additional charges.',
  },
  {
    id: 'proposal-setup',
    image: 'ec-proposal',
    name: 'Proposal Setup',
    price: '$120',
    audience: 'Marriage proposals',
    description:
      'A romantic setup designed for marriage proposals and once-in-a-lifetime moments.',
    inclusionsLabel: 'Includes',
    inclusions: ['Styled setup', 'Flowers', 'Wine', 'Snacks'],
    // CONFIRM: photo/video service availability before listing it as an inclusion.
    note: 'Ask us about photo and video coverage for your proposal.',
  },
  {
    id: 'corporate-retreat',
    image: 'ec-group',
    name: 'Corporate & Group Retreats',
    price: 'Custom quote',
    audience: 'Teams, companies & large groups',
    description:
      'Custom outdoor experiences for corporate groups, team building and larger gatherings.',
    note: 'Share your date, group size, venue and requirements for a quotation.',
  },
  {
    id: 'deluxe-self-setup',
    image: 'ec-lakeside',
    name: 'Deluxe Self-Set-Up',
    price: '$30',
    priceNote: 'per day',
    audience: 'Rentals for self-set-up campers',
    description:
      'A rental option for customers who prefer to set up themselves.',
    // CONFIRM: equipment, collection/return, deposit and rental conditions.
    note: 'Equipment, collection and rental terms are confirmed when you enquire.',
  },
];

// LOCATIONS (GUIDE SECTION)
export const LOCATIONS = [
  {
    key: 'haka',
    name: 'Haka Game Park',
    area: 'Msasa, Harare',
    description:
      'Our featured glamping venue — an outdoor escape without leaving Harare. Game drives are included in the park entrance.',
  },
  {
    key: 'wingate',
    name: 'Wingate Powerboat Club',
    area: 'Lake Chivero',
    description:
      'Lakeside setups and outings, with canoeing and horse riding available through the venue.',
  },
  {
    key: 'waters-edge',
    name: 'Waters Edge Resort',
    area: 'Mazowe',
    // CONFIRM: what the ~$80 per person includes before publishing as a bookable offer.
    description:
      'A getaway option at an indicative ~$80 per person. Ask us what is currently included.',
  },
  {
    key: 'custom',
    name: 'Your Own Location',
    area: 'Home or venue of your choice',
    description:
      'Have a setup at home or somewhere special — subject to suitability, logistics and confirmation.',
  },
];

// PRICING TRANSPARENCY
export const EXTRAS = [
  { name: 'Small braai setup', price: '$5', note: 'Charcoal not included' },
  { name: 'Projector & movie night', price: '$30', note: 'Movies included' },
];

export const VENUE_FEES = [
  {
    venue: 'Haka Game Park',
    fees: [
      { name: 'Adult — day entrance', price: '$10 pp' },
      { name: 'Adult — night entrance', price: '$15 pp' },
      { name: 'Child entrance', price: '$8 pp' },
    ],
  },
];

export const VENUE_ACTIVITIES = [
  { name: 'Game drives', venue: 'Haka Game Park', price: 'Included in entrance' },
  { name: 'Canoeing', venue: 'Wingate Powerboat Club', price: '$20 for 3 people' },
  { name: 'Horse riding', venue: 'Wingate Powerboat Club', price: '$20 per adult' },
  { name: 'Fishing', venue: 'Selected venues', price: 'Free' },
];

// FEATURES (WHY BOOK WITH US) SECTION
export const FEATURES = [
  {
    title: 'Arrive to a ready-made setup',
    icon: '/tent.svg',
    variant: 'green',
    description:
      'Your tent, bedding, lighting and furniture are prepared before you arrive. We handle the setup and the breakdown — you just relax.',
  },
  {
    title: 'Comfort in the outdoors',
    icon: '/bed.svg',
    variant: 'green',
    description:
      'Proper beds, cosy bedding, lamps and lounge furniture make glamping far more comfortable than traditional camping.',
  },
  {
    title: 'An experience for every occasion',
    icon: '/calendar.svg',
    variant: 'green',
    description:
      'Romantic escapes, family outings, birthdays, proposals, picnics, movie nights and group gatherings — styled around your moment.',
  },
  {
    title: 'Flexible locations',
    icon: '/location.svg',
    variant: 'orange',
    description:
      'Choose a partner venue such as Haka Game Park or Wingate Powerboat Club, or ask us about a setup at a location of your choice.',
  },
];

// BOOKING FORM
export const BOOKING_LOCATIONS = [
  'Haka Game Park (Msasa)',
  'Wingate Powerboat Club (Lake Chivero)',
  'Waters Edge Resort (Mazowe)',
  'Custom / home location',
  'Not sure yet',
];

export const OCCASIONS = [
  'Just relaxing',
  'Romantic getaway',
  'Birthday',
  'Anniversary',
  'Marriage proposal',
  'Family outing',
  'Group gathering',
  'Corporate / team experience',
  'Picnic',
  'Movie night',
  'Other',
];

// BOOKING POLICIES — single source of truth.
// Used by the Booking Information section, booking form, FAQ and blog articles.
export const BOOKING_TIMES = {
  day: {
    label: 'Day booking',
    hours: '12:00 PM – 8:00 PM',
    ready: 'Complete setup ready by 12:00 PM',
    leave: 'Vacate by 8:00 PM',
    extra: 'Late departure: $10 per 30 minutes',
  },
  night: {
    label: 'Night booking',
    hours: '3:00 PM – 10:00 AM the following day',
    ready: 'Complete setup ready by 3:00 PM',
    leave: 'Check out by 10:00 AM',
    extra: 'Arrival before 3:00 PM is not guaranteed unless arranged in advance',
  },
};

export const DEPOSIT_POLICY = {
  summary: 'A 50% deposit confirms your booking. The remaining 50% is payable on arrival.',
  points: [
    'A 50% deposit is required upfront to confirm a booking.',
    'The remaining 50% is payable on arrival.',
    'Proposal and birthday bookings have their own deposit terms (see Cancellations).',
  ],
};

// Proposal and birthday bookings follow SPECIAL terms, which take precedence over
// the standard tiers. Package ids listed here trigger the special terms in the booking form.
export const SPECIAL_TERMS_PACKAGE_IDS = ['proposal-setup', 'birthday-setup'];

export const CANCELLATION_POLICY = {
  standard: {
    title: 'Standard bookings',
    tiers: [
      { when: '7 or more days before your booking', outcome: '100% of the deposit refunded' },
      { when: '3 to 6 days before your booking', outcome: '50% of the deposit refunded' },
      { when: 'Less than 3 days before your booking', outcome: 'Deposit is non-refundable' },
      { when: 'No-show', outcome: 'Full booking amount is payable' },
    ],
  },
  special: {
    title: 'Proposal and birthday bookings',
    intro:
      'These packages need extra planning and customised preparation, so they have their own terms, which replace the standard cancellation terms above.',
    points: [
      'A 50% deposit is required to confirm the booking.',
      'The deposit is fully refundable within 48 hours of making the booking.',
      'After 48 hours, the deposit is non-refundable, however far away the booking date is.',
      'The remaining balance is payable on arrival.',
    ],
    short:
      'Your deposit is fully refundable within 48 hours of booking. After that it is non-refundable, however far away your booking date is.',
  },
};

export const WEATHER_POLICY = {
  season: "Zimbabwe's rainy season runs from November to March.",
  reschedule:
    'If severe weather is forecast within 24 hours of your booking, you get a free reschedule to any available date within 30 days.',
  proceed: 'If you choose to go ahead despite weather warnings, no refund is issued.',
  definitionIntro: 'For this policy, severe weather means:',
  definition: [
    'Heavy rain',
    'Lightning',
    'A storm warning issued by the Zimbabwe Meteorological Services Department (Zimbabwe Met Office)',
  ],
  clarification:
    'Light or passing rain on its own does not automatically qualify for a free reschedule.',
};

export const GROUND_SUPPORT = {
  points: [
    'An Exquisite Camping team member is on call during all active bookings.',
    `Reach our support team on WhatsApp: ${BUSINESS.whatsappDisplay}.`,
    'At Haka Game Park, park staff and Exquisite Camping staff are separate teams — contact us directly for anything to do with your setup.',
  ],
};

export const SUPPORT_MESSAGE =
  'Hello Exquisite Camping,\n\nI have an active booking and need assistance with my setup.\n\nName:\nLocation:\nIssue:';

// FAQ
export const FAQS = [
  {
    question: 'Do I need to bring my own tent?',
    answer:
      'No. Our glamping setups are prepared by us, including the tent and the listed setup essentials. We will let you know if there is anything personal you should bring when we confirm your booking.',
  },
  {
    question: 'Where can I book a setup?',
    answer:
      'Our featured venues are Haka Game Park in Msasa and Wingate Powerboat Club at Lake Chivero. You can also enquire about a setup at your home or another location, subject to confirmation.',
  },
  {
    question: 'Are venue entrance fees included?',
    answer:
      'No. Venue entrance fees and venue activities are charged separately by the venue unless a package explicitly says otherwise. Fees are set by the venue and may change.',
  },
  {
    question: 'Can I book for a birthday, anniversary or proposal?',
    answer:
      'Yes. Birthday, anniversary and proposal setups are part of our packages, and you can tell us about any custom requirements when you enquire.',
  },
  {
    question: 'Are food and drinks included?',
    answer:
      'It depends on the package. Some setups include wine, snacks or treats — check the inclusions listed for the package you choose.',
  },
  {
    question: 'Is there a bathroom or shower?',
    answer:
      'Facilities depend on the venue and location, and are not available everywhere. Please ask us about facilities for your chosen location before booking.',
  },
  {
    question: 'What are the booking times?',
    answer: `Day bookings run ${BOOKING_TIMES.day.hours}: the setup is ready by 12:00 PM and you vacate by 8:00 PM, with late departure charged at $10 per 30 minutes. Night bookings run ${BOOKING_TIMES.night.hours}: the setup is ready by 3:00 PM and check-out is by 10:00 AM. Arrival before 3:00 PM is not guaranteed unless arranged in advance.`,
  },
  {
    question: 'How do I make and secure a booking?',
    answer:
      'Send us an enquiry using the booking form or message us on WhatsApp. Once we confirm availability and your final price, a 50% deposit secures your booking and the remaining 50% is payable on arrival. Proposal and birthday bookings have special deposit terms, explained in our booking information. Your booking is only confirmed once we have confirmed it and received your deposit.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'Standard bookings: cancel 7 or more days before your booking for a 100% deposit refund, or 3 to 6 days before for a 50% deposit refund. With less than 3 days to go, the deposit is non-refundable, and a no-show means the full booking amount is payable. Proposal and birthday bookings have separate terms that replace these: the deposit is fully refundable within 48 hours of making the booking, and non-refundable after that, however far away the booking date is.',
  },
  {
    question: 'What happens if the weather is bad?',
    answer:
      "If severe weather — heavy rain, lightning or a storm warning from the Zimbabwe Meteorological Services Department — is forecast within 24 hours of your booking, you get a free reschedule to any available date within 30 days. If you choose to go ahead despite weather warnings, no refund is issued. Light or passing rain on its own doesn't automatically qualify.",
  },
  {
    question: 'Who do I contact during my booking?',
    answer: `An Exquisite Camping team member is on call during all active bookings — message us on WhatsApp at ${BUSINESS.whatsappDisplay}. At Haka Game Park, park staff are a separate team, so please contact us directly about anything to do with your setup.`,
  },
];

// FOOTER SECTION
export const FOOTER_LINKS = [
  {
    title: 'Experiences',
    links: [
      { label: 'All experiences', href: '/experiences' },
      { label: 'Packages & pricing', href: '/packages' },
      { label: 'Build your own setup', href: '/build-your-experience' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Locations', href: '/locations' },
    ],
  },
  {
    title: 'Plan your visit',
    links: [
      { label: 'Book now', href: '/book' },
      { label: 'Booking policies', href: '/policies' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Journal', href: '/blog' },
      { label: 'About us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const FOOTER_CONTACT_INFO = {
  title: 'Contact Us',
  links: [
    {
      label: 'WhatsApp',
      value: BUSINESS.whatsappDisplay,
      href: whatsappLink(GENERAL_ENQUIRY_MESSAGE),
    },
    {
      label: 'Call',
      value: BUSINESS.whatsappDisplay,
      href: `tel:+${BUSINESS.whatsappNumber}`,
    },
    ...(BUSINESS.email
      ? [{ label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` }]
      : []),
    { label: 'Based in', value: BUSINESS.location, href: '' },
  ],
};

export const SOCIALS = {
  title: 'Social',
  links: [
    { label: 'Facebook', icon: '/facebook.svg', href: BUSINESS.facebook },
    { label: 'Instagram', icon: '/instagram.svg', href: BUSINESS.instagram },
  ],
};
