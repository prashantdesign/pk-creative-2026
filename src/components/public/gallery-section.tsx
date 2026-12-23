'use client';

import React, { useMemo, useState } from 'react';
import type { GalleryCategory, GalleryImage } from '@/types';
import { imgSrc } from '@/lib/image-url';
import Lightbox from '@/components/public/lightbox';
import FilterChips from '@/components/public/filter-chips';

const BATCH = 24;

export default function GallerySection({ images, categories }: { images: GalleryImage[]; categories: GalleryCategory[] }) {
  const [category, setCategory] = useState('all');
  const [count, setCount] = useState(BATCH);
  const [open, setOpen] = useState<number | null>(null);

  // Sorted by title so pieces from the same job sit together
  const shown = useMemo(
    () =>
      images
        .filter((i) => i.imageUrl && (category === 'all' || i.galleryCategoryId === category))
        .sort((a, b) => (a.title || '').localeCompare(b.title || ''))
        .map((i) => ({ src: i.imageUrl, alt: i.title?.trim() || 'Design by PK Creative', id: i.id })),
    [images, category]
  );
  const used = categories.filter((c) => images.some((i) => i.galleryCategoryId === c.id));

  if (images.length === 0) {
    return <p className="wrap py-12 text-lg text-muted-foreground">The gallery is being updated. Please check back soon.</p>;
  }

  return (
    <section aria-label="Gallery" className="pb-12">
      {used.length > 1 && (
        <div className="wrap mb-8">
          <FilterChips
            label="Filter gallery"
            options={[{ id: 'all', name: 'All' }, ...used.map((c) => ({ id: c.id, name: c.name.replace(/\bAi\b/g, 'AI') }))]}
            value={category}
            onChange={(id) => {
              setCategory(id);
              setCount(BATCH);
            }}
          />
        </div>
      )}
      <ul className="wrap grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {shown.slice(0, count).map((image, i) => (
          <li key={image.id} className="reveal">
            <button type="button" onClick={() => setOpen(i)} className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-secondary md:rounded-[1.5rem]" aria-label={`Open ${image.alt}`}>
              <img
                src={imgSrc(image.src, 640)}
                alt={image.alt}
                loading={i < 4 ? 'eager' : 'lazy'}
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>
      {shown.length > count && (
        <div className="wrap mt-10 text-center">
          <button type="button" onClick={() => setCount((c) => c + BATCH)} className="btn btn-line">Show more</button>
        </div>
      )}
      <Lightbox images={shown} index={open} onChange={setOpen} />
    </section>
  );
}
