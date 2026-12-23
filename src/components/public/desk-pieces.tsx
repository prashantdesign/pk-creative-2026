import React from 'react';
import Image from 'next/image';
import type { SiteItem } from '@/lib/sites';
import type { WorkItem } from '@/lib/projects';
import type { DeskPiece } from '@/components/public/desk';
import { BrowserFrame, PhoneFrame } from '@/components/public/frames';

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
type Placement = Pick<DeskPiece, 'at' | 'phone' | 'rotate'>;

export function cutoutPiece(id: CutoutId, place: Placement, items: WorkItem[], priority = false): DeskPiece {
  const c = CUTOUTS[id];
  return {
    id,
    ...place,
    href: items.some((i) => i.slug === c.slug) ? `/work/${c.slug}` : '/work',
    label: c.name,
    node: (
      <Image
        src={c.src}
        alt={c.name}
        width={c.w}
        height={c.h}
        sizes={`(max-width: 767px) ${Math.round((place.phone || place.at).w)}vw, ${Math.round(place.at.w * 0.6)}vw`}
        priority={priority}
        draggable={false}
        className="cutout block h-auto w-full"
      />
    ),
  };
}

export function sitePiece(site: SiteItem, kind: 'browser' | 'phone', place: Placement, priority = false): DeskPiece {
  const sizes = `(max-width: 767px) ${Math.round((place.phone || place.at).w)}vw, ${Math.round(place.at.w * 0.6)}vw`;
  return {
    id: `${kind}-${site.host}`,
    ...place,
    href: site.url,
    label: `${site.name} website, opens in a new tab`,
    node: kind === 'browser' ? <BrowserFrame site={site} sizes={sizes} priority={priority} /> : <PhoneFrame site={site} sizes={sizes} priority={priority} />,
  };
}
