import React from 'react';
import { MoreLabel } from '@/components/public/icons';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getInitialSiteContent } from '@/lib/server-utils';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd, absoluteUrl } from '@/lib/seo';
import { POSTS, postsByCategory } from '@/lib/posts';
import { CATEGORIES } from '@/content/categories';
import SiteShell from '@/components/public/site-shell';
import PageHero from '@/components/public/page-hero';
import PostCard from '@/components/blog/post-card';
import JsonLd from '@/components/json-ld';

export const revalidate = 3600;

const base = buildMetadata({
  title: 'Guides | Website, SEO & Branding Tips for Indian Businesses',
  description: `${POSTS.length}+ practical guides on website design cost, SEO, local search, branding, UI/UX, social media and speed from the PK Creative team in Ahmedabad.`,
  path: '/blog',
  keywords: ['website design guides', 'SEO tips India', 'web design blog', 'digital marketing guides India'],
});
export const metadata: Metadata = {
  ...base,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/feed.xml' } },
};

export default async function BlogIndex() {
  const siteContent = await getInitialSiteContent();
  const latest = POSTS.slice(0, 12);
  return (
    <SiteShell content={siteContent}>
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Guides', description: 'PK Creative guides', path: '/blog', type: 'CollectionPage' }),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: latest.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/blog/${p.slug}`), name: p.title })),
          },
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/blog' }]),
        ]}
      />
        <PageHero title="Grow with better websites" description="Straight answers on website cost, SEO, branding and marketing, written for Indian businesses." />

        <section aria-labelledby="topics" className="wrap">
          <h2 id="topics" className="sr-only">Browse by topic</h2>
          <ul className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/blog/category/${c.slug}`} className="chip">
                  {c.name} <span className="ml-2 text-xs text-muted-foreground">{postsByCategory(c.slug).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="latest" className="wrap py-12 md:py-16">
          <h2 id="latest" className="display display-lg mb-8 text-center">Latest guides</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>

        <div className="wrap space-y-16 pb-14">
          {CATEGORIES.map((c) => (
            <section key={c.slug} aria-labelledby={`cat-${c.slug}`}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-border pb-3">
                <h2 id={`cat-${c.slug}`} className="display display-md">{c.name}</h2>
                <Link href={`/blog/category/${c.slug}`} className="more !text-sm"><MoreLabel>See all<span className="sr-only"> in {c.name}</span></MoreLabel></Link>
              </div>
              <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                {postsByCategory(c.slug).slice(0, 6).map((p) => (
                  <li key={p.slug}><Link href={`/blog/${p.slug}`} className="block py-1 text-muted-foreground hover:text-primary">{p.title}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
    </SiteShell>
  );
}
