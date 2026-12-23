import React from 'react';
import type { SiteItem } from '@/lib/sites';
import type { WorkItem } from '@/lib/projects';
import Cutout, { type CutoutId } from '@/components/public/cutout';
import { Laptop, Phone } from '@/components/public/frames';

/** Which real work stands under each service headline: a laptop with phones, or a row of pieces. */
const VISUALS: Record<string, { laptop?: string; phones?: string[]; cutouts?: CutoutId[] }> = {
  '/services/website-design-ahmedabad': { laptop: 'mahanaad.in', phones: ['mahanaad.in'] },
  '/services/website-design-rajasthan': { laptop: 'captainsofjawai.com', phones: ['jawaimumal.com', 'lordsofjawai.com'] },
  '/services/ui-ux-design': { phones: ['jawaimumal.com', 'lordsofjawai.com', 'mahanaad.in'] },
  '/services/branding': { cutouts: ['green', 'orange', 'weekly'] },
  '/services/graphic-design': { cutouts: ['productivity', 'tee', 'parijaat'] },
  '/services/social-media-management': { cutouts: ['parijaatLight', 'tee', 'parijaat'] },
  '/services/seo': { laptop: 'lordsofjawai.com', phones: ['captainsofjawai.com'] },
};

const later = (i: number) => ({ '--i': i + 3 }) as React.CSSProperties;

export default function ServiceVisual({ path, sites, items }: { path: string; sites: SiteItem[]; items: WorkItem[] }) {
  const v = VISUALS[path];
  if (!v) return null;
  const find = (host: string) => sites.find((s) => s.host === host);
  const laptop = v.laptop ? find(v.laptop) : undefined;
  const phones = (v.phones || []).map(find).filter((s): s is SiteItem => !!s?.phone);

  if (laptop?.full) {
    return (
      <div className="site-card relative mx-auto mt-14 max-w-[62rem] pb-[4%]">
        <div className="settle" style={later(0)}><Laptop site={laptop} sizes="(max-width: 1023px) 95vw, 820px" priority /></div>
        {phones.map((p, i) => (
          <div key={p.host} className={`absolute bottom-0 w-[17%] ${i === 0 ? 'right-[2%]' : 'left-[2%]'}`}>
            <div className="settle" style={later(i + 1)}><Phone site={p} sizes="(max-width: 1023px) 18vw, 170px" /></div>
          </div>
        ))}
      </div>
    );
  }

  if (!v.cutouts && !phones.length) return null;
  return (
    <ul className="mx-auto mt-14 flex max-w-[54rem] items-end justify-center gap-[4%]">
      {(v.cutouts || phones).map((piece, i) => (
        <li key={i} className={`settle ${i === 1 ? 'w-[36%]' : 'w-[27%]'}`} style={later(i)}>
          {typeof piece === 'string' ? (
            <Cutout id={piece} items={items} sizes="(max-width: 1023px) 36vw, 320px" priority={i === 1} />
          ) : (
            <Phone site={piece} sizes="(max-width: 1023px) 36vw, 320px" priority={i === 1} />
          )}
        </li>
      ))}
    </ul>
  );
}
