import React from 'react';
import type { Metadata } from 'next';
import { getInitialSiteContent } from '@/lib/server-utils';
import SiteShell from '@/components/public/site-shell';
import ContactSection from '@/components/public/contact-section';
import JsonLd from '@/components/json-ld';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'Contact PK Creative | Get a Free Website & Branding Quote',
  description: 'Get in touch with PK Creative to discuss website design, branding, graphic design, social media or SEO. Free quote, reply within one business day.',
  path: '/contact',
  keywords: ['contact web design agency', 'hire website designer India', 'free website quote'],
});

export default async function ContactPage() {
  const siteContent = await getInitialSiteContent();

  return (
    <SiteShell content={siteContent} tone="violet">
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Contact PK Creative', description: 'Contact the PK Creative team', path: '/contact', type: 'ContactPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
        ]}
      />
        <ContactSection content={siteContent} asPage />
    </SiteShell>
  );
}
