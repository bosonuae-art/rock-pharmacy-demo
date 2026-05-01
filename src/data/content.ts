/**
 * Single source of truth for all copy on the site.
 */

/**
 * Vite base prefix (always ends with "/"). Lets us deploy under a subpath
 * like /rock-pharmacy-demo/ on GitHub Pages while still working at "/" in
 * a future production deploy. Apply to all paths into /public.
 */
const ASSET_BASE = import.meta.env.BASE_URL;

export type ConfirmableString = {
  publicCopy: string;
  needsConfirmation: boolean;
};

export const LOGO = {
  src: `${ASSET_BASE}images/logo.jpg`,
  alt: "Rock Pharmacy — Your wellness is our vocation",
  /** Natural dimensions of the source image. */
  naturalWidth: 1800,
  naturalHeight: 649,
  /** Aspect ratio is ~2.77:1. Display height drives width. */
} as const;

export const STOREFRONT_PHOTO = {
  src: `${ASSET_BASE}images/storefront.jpg`,
  alt: "Rock Pharmacy storefront at 1201 South Main Street, Boerne, TX",
  naturalWidth: 900,
  naturalHeight: 543,
  needsConfirmation: true,
} as const;

export const INSIDE_COUNTER_PHOTO = {
  src: `${ASSET_BASE}images/inside-counter.jpg`,
  alt:
    "Peter Oraekwe behind the counter at Rock Pharmacy, beneath a 'Welcome to Rock Pharmacy' sign",
  naturalWidth: 533,
  naturalHeight: 476,
  needsConfirmation: true,
} as const;

export const BUSINESS = {
  name: "Rock Pharmacy",
  address: {
    line1: "1201 South Main Street",
    city: "Boerne",
    region: "TX",
    postalCode: "78006",
    country: "US",
  },
  phone: "830-357-5052",
  phoneE164: "+18303575052",
  phoneHref: "tel:8303575052",
  fax: "830-357-5053",
  faxHref: "fax:8303575053",
} as const;

export const CTAS = {
  refillUrl:
    "https://portal.digitalpharmacist.com/?pharmacy_id=3b3fa00d-8882-46b6-9f7f-0c6595cc87f6",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rock+Pharmacy+1201+S+Main+St+Boerne+TX+78006",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=0x0:0x65b4a8e92edbb328",
  readReviewsUrl:
    "https://www.google.com/search?q=Rock+Pharmacy+Boerne+TX+reviews",
} as const;

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Owner", href: "#owner" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO = {
  eyebrow: "Locally owned in Boerne, Texas",
  headline: "Your neighborhood pharmacy in Boerne.",
  subhead:
    "Refills, transfers, and local delivery — handled by a real pharmacist who answers the phone.",
  primaryCta: { label: "Refill online", href: CTAS.refillUrl, external: true },
  secondaryCta: {
    label: `Call ${BUSINESS.phone}`,
    href: BUSINESS.phoneHref,
    external: false,
  },
  addressLine: `${BUSINESS.address.line1}, ${BUSINESS.address.city}, ${BUSINESS.address.region}`,
  hoursLine: {
    publicCopy: "Call to confirm hours.",
    needsConfirmation: true,
  } as ConfirmableString,
} as const;

export const TRUST_BAR = [
  { label: "Locally owned & operated" },
  { label: "Pharm.D., Texas Southern University" },
  { label: "Registered pharmacist since 2001" },
  { label: "APhA immunization-certified" },
  { label: "Diabetic educator training" },
  { label: "IV-certified (UT Austin)" },
] as const;

export const SERVICES = [
  {
    icon: "Pill",
    title: "Prescription refills",
    description: "Refill online through our patient portal — open 24/7.",
  },
  {
    icon: "ArrowRightLeft",
    title: "Prescription transfers",
    description: "Switching pharmacies? Call us — we handle the paperwork.",
  },
  {
    icon: "Truck",
    title: "Local delivery",
    description: "Delivery in Boerne and surrounding areas. Call to confirm yours.",
  },
  {
    icon: "FlaskConical",
    title: "Compounding",
    description: "Custom-prepared medications. Call to discuss what you need.",
  },
  {
    icon: "Syringe",
    title: "Immunizations",
    description: "Walk-in vaccinations. Call ahead to confirm what's in stock.",
  },
  {
    icon: "ClipboardCheck",
    title: "Medication Therapy Management",
    description: "One-on-one medication review with your pharmacist.",
  },
  {
    icon: "Activity",
    title: "Diabetic supplies",
    description: "Test strips, meters, lancets, and education from a trained pharmacist.",
  },
  {
    icon: "Leaf",
    title: "Vitamins & supplements",
    description: "A curated selection of vitamins, supplements, and wellness products.",
  },
  {
    icon: "ShoppingBag",
    title: "Over-the-counter (OTC)",
    description: "Pain relievers, cold remedies, allergy medications, and more.",
  },
  {
    icon: "Bandage",
    title: "Braces & supports",
    description: "Knee, back, wrist, and ankle braces in stock.",
  },
  {
    icon: "Wheelchair",
    title: "Durable medical equipment",
    description: "DME for home use. Ask about availability.",
  },
  {
    icon: "MessageCircle",
    title: "Personal pharmacist consultation",
    description: "A real pharmacist on the phone — every call.",
  },
] as const;

export const WHY_US = [
  {
    title: "A real pharmacist on every call",
    body: "When you call us, you talk to a registered pharmacist — not a hold queue.",
  },
  {
    title: "Local delivery in Boerne",
    body: "We deliver to homes and offices around Boerne. Call to confirm your area.",
  },
  {
    title: "We handle transfers for you",
    body: "Switching from another pharmacy is a phone call. We take care of the paperwork with your old pharmacy.",
  },
  {
    title: "Independent and locally owned",
    body: "We're not a chain. Decisions get made here, not at a corporate desk.",
  },
  {
    title: "Insurance + cash-pay friendly",
    body: "We accept most major insurance plans, and we'll talk through cash-pay options if you don't.",
  },
  {
    title: "Walk-in immunizations",
    body: "Most days, walk-ins are welcome. A quick call ahead confirms availability.",
  },
] as const;

export const OWNER = {
  name: "Peter C. Oraekwe, Pharm.D., RPH",
  title: "Owner & Pharmacist",
  bio: [
    "Peter has been a registered pharmacist since 2001, with a Doctor of Pharmacy from Texas Southern University.",
    "Before opening Rock Pharmacy, he spent 11 years at Walgreens — including three years as pharmacy manager — and trained at Professional Compounding Corporation of America during his early career.",
    "He's certified by the American Pharmacists Association in immunization and medication therapy management, has IV certification from UT Austin, and completed diabetes-educator training through the American Association of Diabetes Educators.",
  ],
  photoSrc: `${ASSET_BASE}images/owner-peter.jpg`,
  photoAlt:
    "Peter Oraekwe, Pharm.D., RPH — owner and pharmacist at Rock Pharmacy",
} as const;

export const TRANSFER = {
  headline: "Want to transfer your prescriptions?",
  body:
    "Call Rock Pharmacy and the team can walk you through the next steps. No forms, no fuss — we handle the transfer with your old pharmacy.",
  cta: { label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref },
} as const;

export const DELIVERY = {
  headline: "We deliver locally.",
  body:
    "Free local delivery in Boerne and the surrounding area. Call to confirm we deliver to your address.",
  cta: { label: "Call to arrange delivery", href: BUSINESS.phoneHref },
  noteOnRadius: {
    publicCopy: "Call to confirm your area.",
    needsConfirmation: true,
  } as ConfirmableString,
} as const;

export const REVIEW_REQUEST = {
  headline: "Add yours.",
  body:
    "If we took good care of you, a short Google review helps your neighbors find us — and tells us what we're doing right.",
  cta: { label: "Leave a Google review", href: CTAS.reviewUrl, external: true },
} as const;

export const FAQ = [
  {
    q: "What are your hours?",
    a: "Hours can shift seasonally — please call us at " +
      BUSINESS.phone +
      " to confirm before you visit.",
  },
  {
    q: "Where are you located?",
    a:
      "We're at " +
      BUSINESS.address.line1 +
      ", " +
      BUSINESS.address.city +
      ", " +
      BUSINESS.address.region +
      " " +
      BUSINESS.address.postalCode +
      ". There's free parking right in front of the store.",
  },
  {
    q: "How do I transfer my prescriptions to Rock Pharmacy?",
    a: "Just give us a call at " +
      BUSINESS.phone +
      " — we'll handle the transfer with your old pharmacy. No forms to fill out.",
  },
  {
    q: "Do you deliver?",
    a: "Yes, we offer local delivery in Boerne and surrounding areas. Call " +
      BUSINESS.phone +
      " to confirm we deliver to your address.",
  },
  {
    q: "Do you accept walk-in immunizations?",
    a: "Most days, yes. Call ahead at " +
      BUSINESS.phone +
      " to confirm we have what you need in stock.",
  },
  {
    q: "How long do refills take?",
    a: "Most refills are ready quickly. Submit a refill through our online portal or give us a call to check on a specific prescription.",
  },
  {
    q: "What if I need something after hours?",
    a: "For pharmacy questions outside our hours, please contact your provider or, in an emergency, call 911 or visit the nearest urgent-care or emergency room.",
  },
  {
    q: "Do you accept my insurance?",
    a: "We accept most major insurance plans. Call " +
      BUSINESS.phone +
      " with your card and we'll verify before you come in.",
  },
] as const;

export const FOOTER_HOURS = {
  publicCopy: "Hours: please call to confirm — they can shift seasonally.",
  needsConfirmation: true,
} as ConfirmableString;

export const FOOTER = {
  tagline: "Locally owned. Locally trusted. In Boerne since 2001.",
  accessibilityStatement:
    "Working toward WCAG 2.1 AA. If you have trouble using this site, please call us.",
  demoDisclaimer:
    "This is a demo build by Bo. Not the live Rock Pharmacy website.",
  copyrightYear: 2026,
} as const;

export const MAP_EMBED = {
  src:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6925.495696909404!2d-98.72715701824646!3d29.78493182376818!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x65b4a8e92edbb328!2sRock+Pharmacy!5e0!3m2!1sen!2sus!4v1532376068788",
  title: "Map showing Rock Pharmacy at 1201 South Main Street, Boerne, TX",
} as const;

export const CONTACT = {
  eyebrow: "Visit us",
  headline: "Find us in Boerne.",
  caption:
    "1201 South Main Street, Boerne, TX 78006 · Free parking right out front.",
} as const;

/**
 * Testimonials curated from publicly-posted Google reviews of Rock Pharmacy.
 * Service-quality reviews only; first name + last initial attribution.
 */
export type Testimonial = {
  quote: string;
  attribution: string;
  date: string;
  rating: 5;
  needsConfirmation: boolean;
};

export const TESTIMONIALS: ReadonlyArray<Testimonial> = [
  {
    quote:
      "This pharmacy is a hidden gem. They are pleasant, they learn your name and treat you like family. They are efficient and friendly like a pharmacy in the olden days. What a pleasant change from the hectic superstores with the over worked staff.",
    attribution: "Bruce H.",
    date: "Local Guide",
    rating: 5,
    needsConfirmation: true,
  },
  {
    quote:
      "We really enjoy Rock Pharmacy. Knowing our pharmacist and being known are great benefits of a small local business. We've never encountered a problem with the service and find it much more enjoyable than waiting in long lines at chain stores. Thanks for great service, Peter!",
    attribution: "David M.",
    date: "Local Guide",
    rating: 5,
    needsConfirmation: true,
  },
  {
    quote:
      "Best Pharmacy ever! Peter, the owner, is so nice and extremely fast filling your scripts. The rest of his staff is awesome as well!",
    attribution: "Launa J.",
    date: "Local Guide",
    rating: 5,
    needsConfirmation: true,
  },
  {
    quote:
      "It's an old-fashion pharmacy where the pharmacist can get to know you. Peter is fantastic and goes the extra mile on customer service. I cannot say enough great things about this place.",
    attribution: "George S.",
    date: "Boerne, TX",
    rating: 5,
    needsConfirmation: true,
  },
  {
    quote:
      "Absolutely the best service you can get. They know you by name and always come through.",
    attribution: "James E.",
    date: "Local Guide",
    rating: 5,
    needsConfirmation: true,
  },
];

export const TESTIMONIALS_HEADING = {
  eyebrow: "What your neighbors say",
  headline: "From the people who actually shop here.",
  body:
    "These are real Google reviews about Rock Pharmacy. Read all 23 — including the not-so-glowing ones — at the link below.",
  rating: { stars: 4.4, count: 23 },
  ctaLabel: "View all reviews on Google",
} as const;

export const META = {
  pageTitle: "Rock Pharmacy — Locally owned pharmacy in Boerne, Texas",
  description:
    "Rock Pharmacy is a locally owned, independent pharmacy in Boerne, TX. Refills, transfers, local delivery, immunizations, compounding, and a real pharmacist on every call. (830) 357-5052.",
  ogTitle: "Rock Pharmacy — Boerne, Texas",
  ogDescription:
    "Locally owned pharmacy in Boerne offering refills, transfers, delivery, compounding, and immunizations. Talk to a real pharmacist when you call.",
  ogUrl: "https://www.rockpharmacytoday.com/",
  ogLocale: "en_US",
} as const;
