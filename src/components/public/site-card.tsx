import React from 'react';
import Image from 'next/image';
import type { SiteItem } from '@/lib/sites';
import { optimizeImageUrl } from '@/lib/image-url';
import { BrowserFrame, PhoneFrame } from '@/components/public/frames';

/** One website on a ground taken from its own colours. The page in the frame scrolls as you pass it. */
export default function SiteCard({ site, layout = 'wide' }: { site: SiteItem; layout?: 'wide' | 'narrow' }) {
  const wide = layout === 'wide';
  return (
    <a href={site.url} target="_blank" rel="noopener noreferrer" className="site-card group flex h-full flex-col">
      <div
        className="relative h-[17rem] overflow-hidden rounded-2xl sm:h-[24rem] lg:h-[31rem]"
        style={{ background: site.ground }}
      >
        {site.full && wide ? (
          <>
            <div className="absolute left-[6%] top-[9%] w-[80%] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5">
              <BrowserFrame site={site} sizes="(max-width: 767px) 80vw, 45vw" className="aspect-[16/11]" />
            </div>
            <div className="absolute bottom-[-9%] right-[5%] w-[21%] transition-transform duration-500 ease-out-expo group-hover:-translate-y-3">
              <PhoneFrame site={site} sizes="(max-width: 767px) 22vw, 13vw" alt="" />
            </div>
          </>
        ) : site.phone ? (
          <div className="absolute left-1/2 top-[9%] w-[44%] max-w-[17.5rem] -translate-x-1/2 transition-transform duration-500 ease-out-expo group-hover:-translate-y-2">
            <PhoneFrame site={site} sizes="(max-width: 767px) 44vw, 280px" />
          </div>
        ) : site.logoUrl ? (
          <Image src={optimizeImageUrl(site.logoUrl, 600)} alt={`${site.name} logo`} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain p-14" />
        ) : null}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="display display-md">{site.name}</h3>
          {site.about && <p className="mt-1 text-muted-foreground">{site.about}</p>}
        </div>
        <span className="shrink-0 pt-1 font-medium underline-offset-4 group-hover:underline">
          Visit<span className="sr-only"> {site.host}, opens in a new tab</span> <span aria-hidden>↗</span>
        </span>
      </div>
    </a>
  );
}

/** Alternates wide and narrow cards so each row leads with a different site. */
export function SiteGrid({ sites }: { sites: SiteItem[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-8">
      {sites.map((site, i) => {
        const lonely = i === sites.length - 1 && i % 2 === 0;
        const wide = lonely || i % 4 === 0 || i % 4 === 3;
        return (
          <li key={site.id} className={lonely ? 'md:col-span-12' : wide ? 'md:col-span-7' : 'md:col-span-5'}>
            <SiteCard site={site} layout={wide ? 'wide' : 'narrow'} />
          </li>
        );
      })}
    </ul>
  );
}
