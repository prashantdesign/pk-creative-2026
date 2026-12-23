import React from 'react';
import type { Metadata } from 'next';
import { getInitialSiteContent } from '@/lib/server-utils';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import SiteShell from '@/components/public/site-shell';
import { ServiceRows } from '@/components/public/services-section';
import PageHero from '@/components/public/page-hero';
import JsonLd from '@/components/json-ld';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'Services | Website Design, UI/UX, Branding & SEO',
  description:
    'Explore PK Creative services: website design in Ahmedabad and Rajasthan, UI/UX design, branding, graphic design, SEO and social media management. Websites from ₹10,000.',
  path: '/services',
  keywords: ['digital agency services India', 'website design services', 'branding services', 'SEO services', 'social media management'],
});

const services = [
  { title: 'Websites, Ahmedabad', href: '/services/website-design-ahmedabad', text: 'Custom, fast websites with a built-in admin panel for Ahmedabad businesses.' },
  { title: 'Websites, Rajasthan', href: '/services/website-design-rajasthan', text: 'Booking-ready websites for hotels, homestays and local brands across Rajasthan.' },
  { title: 'UI/UX Design', href: '/services/ui-ux-design', text: 'Screens, user flows and prototypes, planned before any code is written.' },
  { title: 'Branding', href: '/services/branding', text: 'Logo, colours, type and the rules for using them.' },
  { title: 'Graphic Design', href: '/services/graphic-design', text: 'Packaging, print, social creatives and campaign visuals.' },
  { title: 'Social Media Management', href: '/services/social-media-management', text: 'A content calendar, post design and publishing.' },
  { title: 'SEO Services', href: '/services/seo', text: 'Technical and local SEO so people can find you on Google.' },
];

export default async function ServicesIndexPage() {
  const siteContent = await getInitialSiteContent();
  return (
    <SiteShell content={siteContent} tone="lilac">
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Services', description: 'All PK Creative services', path: '/services', type: 'CollectionPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
        ]}
      />
        <PageHero
          tone="lilac"
          title="Services"
          description="Websites, branding, design, social media and SEO. Pick one, or ask for them together."
        />
        <section className="tone-lilac pb-20 md:pb-32">
          <div className="wrap">
            <ServiceRows services={services} heading="h2" />
          </div>
        </section>
    </SiteShell>
  );
}
