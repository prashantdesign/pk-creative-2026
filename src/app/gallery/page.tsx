import React from 'react';
import type { Metadata } from 'next';
import type { GalleryCategory, GalleryImage } from '@/types';
import { getInitialSiteContent, getPublicCollection } from '@/lib/server-utils';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import JsonLd from '@/components/json-ld';
import SiteShell from '@/components/public/site-shell';
import PageHero from '@/components/public/page-hero';
import GallerySection from '@/components/public/gallery-section';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'Creative Gallery | Graphic Design & Branding | PK Creative',
  description: 'Explore the PK Creative gallery: graphic design, social media creatives, branding and campaign visuals.',
  path: '/gallery',
  keywords: ['graphic design gallery', 'branding showcase', 'social media creatives'],
});

export default async function GalleryPage() {
  const [content, images, categories] = await Promise.all([
    getInitialSiteContent(),
    getPublicCollection<GalleryImage>('pkcreative_galleryImages'),
    getPublicCollection<GalleryCategory>('pkcreative_galleryCategories'),
  ]);

  return (
    <SiteShell content={content}>
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Creative Gallery', description: 'PK Creative gallery', path: '/gallery', type: 'CollectionPage' }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }]),
        ]}
      />
      <PageHero
        title={content?.gallerySectionTitle || 'Gallery'}
        description={content?.gallerySectionDescription || 'Posters, packaging, product shots and social posts. Tap any piece to see it full size.'}
      />
      <GallerySection images={images} categories={categories} />
    </SiteShell>
  );
}
