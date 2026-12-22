import React from 'react';
import Header from '@/components/public/header';
import Footer from '@/components/public/footer';
import TeamGrid from './team-grid';
import { getPublicCollection } from '@/lib/server-utils';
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
  const members = await getPublicCollection<TeamMember>('pkcreative_teamMembers');
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Our Team', description: 'The PK Creative team', path: '/team', type: 'AboutPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Team', path: '/team' }]),
        ]}
      />
      <Header />
      <main id="main-content" className="flex-1 pb-16">
        <PageHero
          title="Who you'll work with"
          description="The people who design and build your project."
        />
        <section className="container mx-auto px-4 py-8 md:px-6">
            <TeamGrid members={members} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
