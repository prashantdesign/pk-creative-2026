import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { WorkItem } from '@/lib/projects';

/**
 * Real work, cut out of its product photos (public/desk). `slug` is the project page it opens;
 * if that project is ever removed or renamed in the admin panel the link falls back to /work.
 */
const CUTOUTS = {
  orange: { src: '/desk/notebook-orange.webp', w: 620, h: 865, name: 'Orange notebook for Simply Scribble', slug: 'notepad-design-for-simply-scribble' },
  green: { src: '/desk/notebook-green.webp', w: 486, h: 686, name: 'Green notebook for Simply Scribble', slug: 'notepad-design-for-simply-scribble' },
  weekly: { src: '/desk/weekly-planner.webp', w: 560, h: 794, name: 'Weekly planner for Simply Scribble', slug: 'weekly-planner-design-for-simply-scribble' },
  productivity: { src: '/desk/productivity-planner.webp', w: 560, h: 743, name: 'Productivity planner for Simply Scribble', slug: 'productivity-planner' },
  tee: { src: '/desk/tee-odyssey.webp', w: 760, h: 710, name: 'Odyssey T-shirt for Nobiy', slug: 'nobiy-lifestyle-social-media-post' },
  parijaat: { src: '/desk/poster-parijaat.webp', w: 560, h: 840, name: 'Exhibition invitation for Parijaat Jewellery', slug: 'parijaat-jewellers-exhibition' },
  parijaatLight: { src: '/desk/poster-parijaat-light.webp', w: 560, h: 840, name: 'Exhibition post for Parijaat Jewellery', slug: 'parijaat-jewellers-exhibition' },
} as const;

export type CutoutId = keyof typeof CUTOUTS;

export default function Cutout({ id, items, sizes, priority }: { id: CutoutId; items: WorkItem[]; sizes: string; priority?: boolean }) {
  const c = CUTOUTS[id];
  return (
    <Link
      href={items.some((i) => i.slug === c.slug) ? `/work/${c.slug}` : '/work'}
      className="block transition-transform duration-700 ease-out-expo hover:-translate-y-3 hover:scale-[1.03]"
    >
      <Image src={c.src} alt={c.name} width={c.w} height={c.h} sizes={sizes} priority={priority} className="cutout block h-auto w-full" />
    </Link>
  );
}
