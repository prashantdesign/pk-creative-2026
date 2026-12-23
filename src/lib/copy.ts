/**
 * Plain-language copy for the public site.
 *
 * Text saved in the admin panel always wins, except when it is still the old generic
 * boilerplate listed here; that is swapped for the plainer line. Editing the field in
 * the admin panel overrides these defaults as usual.
 */
import type { SiteContent } from '@/types';
import { BUSINESS_ADDRESS } from '@/lib/seo';

export const COPY = {
  heroTitle: 'Websites and brand design for businesses in Ahmedabad and Rajasthan',
  heroSubtitle:
    "I'm Prashant. I design and build websites, logos and social posts. Websites start at ₹10,000, and you can edit them yourself.",
  aboutText:
    "I'm Prashant Kumar, and I run PK Creative from Ahmedabad. You talk to me directly: I learn what your business needs, design it, build it and help after it goes live. No sales team in between.",
  contactTitle: 'Tell me what you need',
  contactDescription: 'Send a few lines about your business. I reply within one business day.',
  footerDescription: 'Website and brand design studio in Ahmedabad, India.',
  metaTitle: 'PK Creative | Website Design & Branding in Ahmedabad',
  metaDescription:
    'Website design, branding and social media design by Prashant Kumar in Ahmedabad. Websites from ₹10,000 with an admin panel you can edit yourself.',
};

/** Openings of the old boilerplate, lower-cased. */
const OLD = [
  'building brands that grow',
  'we are a premier creative agency',
  'at pk creative, we believe that exceptional design',
  "let's build something extraordinary",
  'ready to elevate your brand',
  'elevating brands through stunning digital experiences',
  'creative solutions for modern brands',
  'pk creative | premium design',
];

export function plain(value: string | undefined | null, replacement: string): string {
  const v = value?.trim();
  if (!v || OLD.some((start) => v.toLowerCase().startsWith(start))) return replacement;
  return v;
}

/** The generated mockup pictures the site launched with. */
const MOCKUPS = ['/pk_hero_visual', '/pk_about_visual', '/pk_contact_visual', 'Hero_Image_Website_', '/about_image_'];

export function ownImage(url: string | undefined | null): string {
  return url && !MOCKUPS.some((m) => url.includes(m)) ? url : '';
}

/** One consistent name and a plain line for each service page. */
export const SERVICES = [
  { title: 'Websites', href: '/services/website-design-ahmedabad', text: 'Business sites, booking sites and online shops, with an admin panel so you can change text and photos.' },
  { title: 'UI/UX design', href: '/services/ui-ux-design', text: 'Screens and user flows for apps and web products, planned before any code is written.' },
  { title: 'Branding', href: '/services/branding', text: 'Logo, colours, type and the rules for using them.' },
  { title: 'Graphic design', href: '/services/graphic-design', text: 'Packaging, print, product mock-ups and campaign creatives.' },
  { title: 'Social media', href: '/services/social-media-management', text: 'Post design, a content calendar and publishing.' },
  { title: 'SEO', href: '/services/seo', text: 'Help people nearby find you on Google.' },
];

export function whatsappHref(content: SiteContent | null | undefined): string {
  const value = content?.socials?.whatsapp;
  if (!value) return '';
  if (value.startsWith('http')) return value;
  return `https://wa.me/${value.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Prashant, I would like to discuss a project.')}`;
}

/** Address lines, preferring what is saved under SEO & Analytics in the admin panel. */
export function addressLines(content: SiteContent | null | undefined): [string, string] {
  const seo = content?.seoSettings;
  return [
    seo?.streetAddress || BUSINESS_ADDRESS.street,
    `${seo?.city || BUSINESS_ADDRESS.city}, ${seo?.region || BUSINESS_ADDRESS.region} ${seo?.postalCode || BUSINESS_ADDRESS.postalCode}`,
  ];
}

/** "+917425081270" -> "+91 74250 81270"; anything else is shown as saved. */
export function formatPhone(value: string): string {
  const m = value.replace(/\s/g, '').match(/^\+91(\d{5})(\d{5})$/);
  return m ? `+91 ${m[1]} ${m[2]}` : value;
}

/** Old CMS headings written for a bigger agency. */
export const OLD_HEADINGS: Record<string, string> = {
  "Websites We've Built": 'Recent websites',
  'Our Services': 'Services',
};
