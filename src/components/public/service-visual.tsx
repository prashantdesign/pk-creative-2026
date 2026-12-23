import React from 'react';
import type { SiteItem } from '@/lib/sites';
import type { WorkItem } from '@/lib/projects';
import Desk, { type DeskPiece } from '@/components/public/desk';
import { cutoutPiece, sitePiece, type CutoutId } from '@/components/public/desk-pieces';

type Spec = { cutout: CutoutId } | { host: string; kind: 'browser' | 'phone' };
type Layout = { x: number; y: number; w: number; r: number };

/** Which real pieces sit beside each service, and where (in % of the desk's width). */
const VISUALS: Record<string, [Spec, Layout][]> = {
  '/services/website-design-ahmedabad': [
    [{ host: 'mahanaad.in', kind: 'browser' }, { x: 2, y: 6, w: 84, r: -2 }],
    [{ host: 'mahanaad.in', kind: 'phone' }, { x: 74, y: 24, w: 23, r: 5 }],
  ],
  '/services/website-design-rajasthan': [
    [{ host: 'captainsofjawai.com', kind: 'browser' }, { x: 14, y: 2, w: 84, r: 2 }],
    [{ host: 'jawaimumal.com', kind: 'phone' }, { x: 3, y: 20, w: 24, r: -5 }],
    [{ host: 'lordsofjawai.com', kind: 'phone' }, { x: 66, y: 25, w: 22, r: 6 }],
  ],
  '/services/ui-ux-design': [
    [{ host: 'jawaimumal.com', kind: 'phone' }, { x: 4, y: 12, w: 28, r: -6 }],
    [{ host: 'mahanaad.in', kind: 'phone' }, { x: 67, y: 10, w: 28, r: 6 }],
    [{ host: 'lordsofjawai.com', kind: 'phone' }, { x: 34, y: 3, w: 32, r: 0 }],
  ],
  '/services/branding': [
    [{ cutout: 'green' }, { x: 5, y: 8, w: 37, r: -8 }],
    [{ cutout: 'weekly' }, { x: 57, y: 3, w: 38, r: 7 }],
    [{ cutout: 'orange' }, { x: 29, y: 13, w: 42, r: -1 }],
  ],
  '/services/graphic-design': [
    [{ cutout: 'productivity' }, { x: 3, y: 5, w: 40, r: -7 }],
    [{ cutout: 'parijaat' }, { x: 60, y: 2, w: 36, r: 5 }],
    [{ cutout: 'tee' }, { x: 27, y: 28, w: 50, r: 3 }],
  ],
  '/services/social-media-management': [
    [{ cutout: 'parijaatLight' }, { x: 6, y: 9, w: 37, r: -6 }],
    [{ cutout: 'tee' }, { x: 48, y: 0, w: 50, r: 6 }],
    [{ cutout: 'parijaat' }, { x: 34, y: 17, w: 37, r: 3 }],
  ],
  '/services/seo': [
    [{ host: 'lordsofjawai.com', kind: 'browser' }, { x: 2, y: 5, w: 88, r: -2 }],
    [{ host: 'captainsofjawai.com', kind: 'phone' }, { x: 74, y: 23, w: 23, r: 6 }],
  ],
};

export default function ServiceVisual({ path, sites, items }: { path: string; sites: SiteItem[]; items: WorkItem[] }) {
  const pieces = (VISUALS[path] || [])
    .map(([spec, l], i) => {
      const at = { x: l.x, y: l.y, w: l.w };
      const place = { at, phone: at, rotate: l.r };
      if ('cutout' in spec) return cutoutPiece(spec.cutout, place, items, i === 0);
      const site = sites.find((s) => s.host === spec.host);
      return site ? sitePiece(site, spec.kind, place, i === 0) : null;
    })
    .filter(Boolean) as DeskPiece[];

  return pieces.length ? <Desk drop pieces={pieces} className="aspect-[100/74]" /> : null;
}
