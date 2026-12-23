import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { WebsiteProject } from '@/types';
import { getInitialSiteContent, getPublicCollection, getWorkItems } from '@/lib/server-utils';
import { toSiteItems } from '@/lib/sites';
import { absoluteUrl, buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import SiteShell from '@/components/public/site-shell';
import PageHero from '@/components/public/page-hero';
import SectionHeader from '@/components/public/section-header';
import { SiteGrid } from '@/components/public/site-card';
import WorkGrid from '@/components/public/work-grid';
import JsonLd from '@/components/json-ld';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'Our Work | Website, Branding & Design Portfolio | PK Creative',
  description: 'Browse the PK Creative portfolio: websites for hotels, safaris and a music academy, plus notebook, T-shirt and social media design.',
  path: '/work',
  keywords: ['web design portfolio', 'branding portfolio', 'PK Creative projects'],
});

export default async function WorkPage() {
  const [content, websites, items] = await Promise.all([
    getInitialSiteContent(),
    getPublicCollection<WebsiteProject>('pkcreative_websiteProjects'),
    getWorkItems(),
  ]);
  const sites = toSiteItems(websites);
  const clients = sites.filter((s) => !s.own);
  const own = sites.filter((s) => s.own);

  return (
    <SiteShell content={content}>
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Our Work', description: 'PK Creative portfolio', path: '/work', type: 'CollectionPage' }),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/work/${p.slug}`), name: p.title })),
          },
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }]),
        ]}
      />
      <PageHero title="Work" description="Websites you can visit, and print, packaging and social design.">
        <div className="flex flex-wrap justify-center gap-3">
          <a href="#websites" className="btn btn-solid">Websites</a>
          {items.length > 0 && <a href="#design" className="btn btn-line">Design</a>}
          <Link href="/gallery" className="btn btn-line">Gallery</Link>
        </div>
      </PageHero>

      <section id="websites" className="pb-12 md:pb-20">
        <div className="wrap">
          <h2 className="sr-only">Websites</h2>
          <SiteGrid sites={clients} />
        </div>
      </section>

      {items.length > 0 && (
        <section id="design" className="band tone-mist">
          <div className="wrap">
            <SectionHeader title="Print, packaging and social" center />
            <WorkGrid items={items} />
          </div>
        </section>
      )}

      {own.length > 0 && (
        <section id="own" className="band">
          <div className="wrap">
            <SectionHeader title="My own sites" center />
            <SiteGrid sites={own} />
          </div>
        </section>
      )}
    </SiteShell>
  );
}
