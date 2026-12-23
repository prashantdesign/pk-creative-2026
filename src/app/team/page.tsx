import React from 'react';
import SiteShell from '@/components/public/site-shell';
import TeamGrid from './team-grid';
import { getInitialSiteContent, getPublicCollection } from '@/lib/server-utils';
import type { TeamMember } from '@/types';
import PageHero from '@/components/public/page-hero';
import JsonLd from '@/components/json-ld';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import { Metadata } from 'next';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'Team | PK Creative, Ahmedabad',
  description: 'The people behind PK Creative, a website and brand design studio in Ahmedabad.',
  path: '/team',
  keywords: ['PK Creative team', 'web designers', 'creative agency team India'],
});

export default async function TeamPage() {
  const [siteContent, members] = await Promise.all([getInitialSiteContent(), getPublicCollection<TeamMember>('pkcreative_teamMembers')]);
  return (
    <SiteShell content={siteContent} tone="sky">
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Our Team', description: 'The PK Creative team', path: '/team', type: 'AboutPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Team', path: '/team' }]),
        ]}
      />
        <PageHero
          tone="sky"
          title="Who you'll work with"
          description="The people who design and build your project."
        />
        <section className="wrap py-14 md:py-20">
            <TeamGrid members={members} />
        </section>
    </SiteShell>
  );
}
