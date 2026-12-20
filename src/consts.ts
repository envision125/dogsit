// ─────────────────────────────────────────────────────────────
//  DWAG SIT — site-wide content. Edit copy, prices & contact here.
// ─────────────────────────────────────────────────────────────

export const SITE_TITLE = 'DWAG SIT';
export const SITE_TAGLINE = 'Trusted care in the Redwoods';
export const SITE_DESCRIPTION =
  'Loving, reliable dog sitting, walking, daycare and overnight boarding in Redwood City and across San Mateo County.';

export const FOUNDER = 'Karla Lada';

// TODO: replace placeholder phone & email with the real ones.
export const CONTACT = {
  area: 'Redwood City · San Mateo County, CA',
  phone: '+1 (650) 123-4567',
  phoneHref: 'tel:+16501234567',
  email: 'info@company.com',
};

// Formspree form id used by every contact form on the site.
export const FORMSPREE_ID = 'xwlejaky';

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Pack', href: '/#pack' },
];

export type Service = {
  code: string;
  title: string;
  price: string;
  unit: string;
  blurb: string;
  description: string;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    code: '01',
    title: 'Overnight Boarding',
    price: '$65',
    unit: 'night',
    blurb: 'Sleepovers in a loving home, cuddles included.',
    description:
      'Your dog stays overnight in a loving home environment with round-the-clock supervision, comfy sleeping arrangements, and plenty of cuddles.',
    features: ['24/7 supervision', 'Daily photo & video updates', "Feeding on your dog's schedule", 'Cozy, home-like environment'],
  },
  {
    code: '02',
    title: 'Daily Dog Walking',
    price: '$25',
    unit: 'walk',
    blurb: 'Neighborhood loops & trail sniffs that tire them out.',
    description:
      'An energizing walk around the neighborhood or local trails to keep your pup happy, healthy, and worn out in the best way.',
    features: ['30–45 minute walks', 'Fresh water & treats', 'Photo update after every walk', 'Flexible scheduling'],
  },
  {
    code: '03',
    title: 'Drop-In Visits',
    price: '$20',
    unit: 'visit',
    blurb: 'Feeding, potty breaks & company while you’re out.',
    description:
      "A quick, caring check-in at your home for feeding, potty breaks, playtime, and companionship while you're away for the day.",
    features: ['15–30 minute visits', 'Feeding & fresh water', 'Potty breaks & playtime', 'Mail & light home check'],
  },
  {
    code: '04',
    title: 'Doggy Daycare',
    price: '$40',
    unit: 'day',
    blurb: 'A full day of supervised play and good company.',
    description:
      'A full day of supervised play, socialization, and exercise so your dog comes home happy, tired, and well cared for.',
    features: ['Supervised group play', 'Rest & quiet time', 'Midday feeding available', 'Great for social pups'],
  },
  {
    code: '05',
    title: 'Pet Taxi',
    price: '$30',
    unit: 'trip',
    blurb: 'Door-to-door rides to the vet, groomer & back.',
    description:
      "Safe, comfortable transportation for your dog to and from vet appointments, groomers, or daycare when you can't make the drive yourself.",
    features: ['Door-to-door pickup', 'Secure, comfortable ride', 'Vet & groomer runs', 'Available by request'],
  },
  {
    code: '06',
    title: 'Meet & Greet',
    price: 'Free',
    unit: '',
    blurb: 'Sniff us out first. No cost, no commitment.',
    description:
      'A no-cost introductory visit so your dog can get comfortable with us before their first booking, and you can ask any questions.',
    features: ['30 minute introduction', 'Discuss routines & needs', 'No obligation', 'Available by appointment'],
  },
];

export const STEPS = [
  {
    title: 'Book a Meet & Greet',
    description: 'Reach out and schedule a free introductory visit so we can meet your pup and learn their routine.',
  },
  {
    title: 'Choose Your Service',
    description: 'Pick what fits, from a quick drop-in visit to a cozy overnight stay.',
  },
  {
    title: "Relax, We've Got This",
    description: 'Enjoy peace of mind with regular photo updates while your dog gets the attention they deserve.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mario L.',
    pup: 'Max',
    quote:
      'My pup Max comes back from every walk happier than ever! The daily photo updates give me such peace of mind while I’m at work.',
  },
  {
    name: 'Jess M.',
    pup: 'Golden retriever',
    quote:
      'Best decision we made for our golden! He gets so excited when we pull up to his sitter’s house. It’s like he’s going to doggy Disneyland.',
  },
  {
    name: 'Emma & David',
    pup: 'Two mixed pups',
    quote:
      'As first-time dog owners, we were nervous about leaving our pups. DWAG SIT made it so easy with their thorough process and constant updates.',
  },
];
