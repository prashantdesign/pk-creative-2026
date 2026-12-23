'use client';

import React, { useState } from 'react';
import { imgSrc } from '@/lib/image-url';
import Lightbox from '@/components/public/lightbox';

/** All images of one project: the first one large, the rest in a grid, each opening full screen. */
export default function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const shots = images.map((src, i) => ({ src, alt: `${title}, image ${i + 1}` }));

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {shots.map((s, i) => (
          <li key={s.src} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <button type="button" onClick={() => setOpen(i)} className="group block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border/70 bg-secondary md:rounded-[1.5rem]" aria-label={`Open ${s.alt}`}>
              <img
                src={imgSrc(s.src, i === 0 ? 1280 : 640)}
                alt={s.alt}
                loading={i < 5 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : undefined}
                decoding="async"
                className="aspect-square h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={shots} index={open} onChange={setOpen} />
    </>
  );
}
