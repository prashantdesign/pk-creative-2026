import React from 'react';
import type { Metadata } from 'next';
import { getInitialSiteContent } from '@/lib/server-utils';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import Header from '@/components/public/header';
import Footer from '@/components/public/footer';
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
  { title: 'Website Design in Ahmedabad', href: '/services/website-design-ahmedabad', text: 'Custom, fast websites with a built-in admin panel for Ahmedabad businesses.' },
  { title: 'Website Design in Rajasthan', href: '/services/website-design-rajasthan', text: 'Booking-ready websites for hotels, homestays and local brands across Rajasthan.' },
  { title: 'UI/UX Design', href: '/services/ui-ux-design', text: 'Screens, user flows and prototypes, planned before any code is written.' },
  { title: 'Branding', href: '/services/branding', text: 'Logo, colours, type and the rules for using them.' },
  { title: 'Graphic Design', href: '/services/graphic-design', text: 'Packaging, print, social creatives and campaign visuals.' },
  { title: 'Social Media Management', href: '/services/social-media-management', text: 'A content calendar, post design and publishing.' },
  { title: 'SEO Services', href: '/services/seo', text: 'Technical and local SEO so people can find you on Google.' },
];

export default async function ServicesIndexPage() {
  const siteContent = await getInitialSiteContent();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Services', description: 'All PK Creative services', path: '/services', type: 'CollectionPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
        ]}
      />
      <Header content={siteContent} />
      <main id="main-content" className="flex-1 pb-16">
        <PageHero
          title="Services"
          description="Websites, branding, design, social media and SEO. Pick one, or ask for them together."
        />
        <section className="container mx-auto px-4 pb-12 md:px-6">
          <ul className="border-t border-border">
            {services.map((s) => (
              <li key={s.href} className="border-b border-border">
                <a href={s.href} className="group grid gap-1 py-6 md:grid-cols-[1fr_1.5fr_auto] md:items-baseline md:gap-8">
                  <h2 className="font-headline text-2xl font-semibold group-hover:text-primary">{s.title}</h2>
                  <p className="text-muted-foreground">{s.text}</p>
                  <span aria-hidden className="hidden text-muted-foreground group-hover:text-primary md:block">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer content={siteContent} />
    </div>
  );
}
