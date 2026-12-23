import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getInitialSiteContent } from '@/lib/server-utils';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd, absoluteUrl } from '@/lib/seo';
import { postsByCategory } from '@/lib/posts';
import { CATEGORIES, getCategory } from '@/content/categories';
import SiteShell from '@/components/public/site-shell';
import PageHero from '@/components/public/page-hero';
import PostCard from '@/components/blog/post-card';
import JsonLd from '@/components/json-ld';

export const revalidate = 3600;
export const dynamicParams = false;

export const generateStaticParams = () => CATEGORIES.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const cat = getCategory((await params).category);
  if (!cat) return {};
  return buildMetadata({
    title: `${cat.title} | PK Creative`,
    description: cat.description,
    path: `/blog/category/${cat.slug}`,
    keywords: [cat.name.toLowerCase(), `${cat.name.toLowerCase()} guides India`, 'PK Creative'],
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const cat = getCategory((await params).category);
  if (!cat) notFound();
  const posts = postsByCategory(cat.slug);
  const siteContent = await getInitialSiteContent();
  const path = `/blog/category/${cat.slug}`;
  return (
    <SiteShell content={siteContent} tone="sky">
      <JsonLd
        data={[
          webPageJsonLd({ name: cat.title, description: cat.description, path, type: 'CollectionPage' }),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/blog/${p.slug}`), name: p.title })),
          },
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/blog' }, { name: cat.name, path }]),
        ]}
      />
        <PageHero tone="sky" title={cat.title} description={cat.description} />
        <section className="wrap grid gap-x-8 gap-y-12 py-14 md:py-20 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </section>
        <div className="wrap flex flex-wrap items-center justify-center gap-3 pb-20">
          <Link href="/blog" className="btn btn-line">All guides</Link>
          <Link href={cat.service.href} className="btn btn-solid">{cat.service.label}</Link>
        </div>
    </SiteShell>
  );
}
