// Shapes of the content the site reads. They mirror the schemas in /studio/schemaTypes.

export interface SanityImage {
  asset?: { _ref?: string; url?: string };
  hotspot?: { x: number; y: number };
  alt?: string;
  /** Local fallback image path (sample data only). */
  src?: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  intro: string;
  phone: string;
  email: string;
  address: { street: string; postalCode: string; city: string };
  geo?: { lat: number; lng: number };
  orgNumber: string;
  legalName?: string;
  previousNames?: string[];
  foundingYear?: number;
  employeeCount?: number;
  seoTitle?: string;
  seoDescription?: string;
  shareImage?: SanityImage;
  sameAs?: string[];
  areaServed?: string[];
  heroImages?: (SanityImage & { _key?: string; caption?: string })[];
  aboutTitle: string;
  aboutText: string;
  aboutImage?: SanityImage;
  certifications: string[];
  paymentMethods: string[];
  perks: { title: string; text: string }[];
  googleRating?: { rating: number; count: number; url?: string };
  mapUrl?: string;
  gettingHere?: { station?: string; walkMinutes?: number; trainText?: string; carText?: string };
  socials?: { facebook?: string; instagram?: string };
}

export interface Service {
  _id: string;
  title: string;
  summary: string;
  priceFrom?: number;
  priceNote?: string;
  icon: string;
  featured?: boolean;
  body?: string;
  slug?: string;
  seoDescription?: string;
}

export interface Employee {
  _id: string;
  name: string;
  role: string;
  bio?: string;
  photo?: SanityImage;
  certifications?: string[];
}

export interface DayHours {
  day: number; // 1 = Monday ... 7 = Sunday
  closed: boolean;
  open?: string; // "07:30"
  close?: string; // "16:00"
}

export interface HoursException {
  _key: string;
  label: string;
  from: string; // YYYY-MM-DD
  to?: string; // YYYY-MM-DD, inclusive
  closed: boolean;
  open?: string;
  close?: string;
}

export interface OpeningHours {
  weekly: DayHours[];
  closedOnPublicHolidays: boolean;
  exceptions: HoursException[];
  note?: string;
}

export interface Announcement {
  _id: string;
  text: string;
  linkText?: string;
  linkHref?: string;
  tone: 'info' | 'season' | 'warning';
  showFrom?: string;
  showUntil?: string;
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
}

export interface Review {
  _id: string;
  author: string;
  text: string;
  rating: number;
}

export interface SiteContent {
  settings: SiteSettings;
  services: Service[];
  employees: Employee[];
  hours: OpeningHours;
  announcements: Announcement[];
  faqs: Faq[];
  reviews: Review[];
}
