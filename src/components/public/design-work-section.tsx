import React from 'react';
import Link from 'next/link';
import type { WorkItem } from '@/lib/projects';
import SectionHeader from '@/components/public/section-header';
import WorkTile from '@/components/public/work-tile';

export default function DesignWorkSection({ items }: { items: WorkItem[] }) {
  if (items.length === 0) return null;
  // Five pieces fill the mosaic exactly: one large, four small
  const mosaic = items.length >= 5;
  const picks = items.slice(0, mosaic ? 5 : 4);

  return (
    <section id="design-work" className="bg-background">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-8">
        <SectionHeader title="Print, packaging and social" className="!mb-6" />
        <Link href="/work" className="btn btn-line mb-8 md:mb-6">See all work</Link>
      </div>
      <ul className={`mt-2 grid grid-cols-2 ${mosaic ? 'md:grid-cols-4' : 'md:grid-cols-2'}`}>
        {picks.map((item, i) => (
          <li key={item.slug} className={mosaic && i === 0 ? 'col-span-2 row-span-2' : ''}>
            <WorkTile item={item} width={mosaic && i === 0 ? 1280 : 800} className="aspect-square h-full w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
