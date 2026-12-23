import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getInitialSiteContent, getPublicCollection } from '@/lib/server-utils';
import SiteShell from '@/components/public/site-shell';
import AboutSection from '@/components/public/about-section';
import SectionHeader from '@/components/public/section-header';
import Steps from '@/components/public/steps';
import PageHero from '@/components/public/page-hero';
import CtaBand from '@/components/public/cta-band';
import JsonLd from '@/components/json-ld';
import type { TeamMember } from '@/types';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'About PK Creative | Design & Development Agency in India',
  description: 'Learn about PK Creative: our story, design philosophy, custom Next.js engineering and the team building premium websites, brands and digital experiences.',
  path: '/about',
  keywords: ['about PK Creative', 'design agency India', 'web development team'],
});

const STEPS = [
  { title: 'We talk', description: 'You tell me about your business and what you need, on WhatsApp, by phone or by email.' },
  { title: 'I design it', description: 'You see the design before anything is built, so changes are easy to make.' },
  { title: 'I build it', description: 'A website that works properly on phones, with an admin panel for your text and photos.' },
  { title: 'It goes live', description: 'I put it online with the basic SEO done, and I am still here to help afterwards.' },
];

export default async function AboutPage() {
  const [siteContent, team] = await Promise.all([
    getInitialSiteContent(),
    getPublicCollection<TeamMember>('pkcreative_teamMembers'),
  ]);

  return (
    <SiteShell content={siteContent}>
      <JsonLd
        data={[
          webPageJsonLd({ name: 'About PK Creative', description: 'About the PK Creative agency', path: '/about', type: 'AboutPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]),
        ]}
      />
        <PageHero
          title="About PK Creative"
          description="A small studio in Ahmedabad for websites and brand design."
        />

        <AboutSection content={siteContent} founder={team[0]} />
        <section className="band">
          <div className="wrap">
            <SectionHeader title="How a project runs" center />
            <Steps steps={STEPS} />
          </div>
        </section>
        <CtaBand title="Have something in mind?">
          <Link href="/contact" className="btn btn-solid">Get a free quote</Link>
          <Link href="/work" className="btn btn-line">See the work</Link>
        </CtaBand>
    </SiteShell>
  );
}
