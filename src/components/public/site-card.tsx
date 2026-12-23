import React from 'react';
import { MoreLabel } from '@/components/public/icons';
import Image from 'next/image';
import type { SiteItem } from '@/lib/sites';
import { optimizeImageUrl } from '@/lib/image-url';
import { Laptop, Phone } from '@/components/public/frames';

/** One website: name on top, the site itself on a device below. The page scrolls as you pass it. */
export default function SiteCard({ site }: { site: SiteItem }) {
  return (
    <a href={site.url} target="_blank" rel="noopener noreferrer" className="site-card tile spot group flex h-full flex-col items-center text-center">
      <div className="px-6 pt-10 md:pt-12">
        <h3 className="display text-[clamp(1.75rem,3vw,2.5rem)]">{site.name}</h3>
        {site.about && <p className="mt-2 text-muted-foreground md:text-lg">{site.about}</p>}
        <span className="more mt-3">
          <MoreLabel>Visit site<span className="sr-only"> {site.host}, opens in a new tab</span></MoreLabel>
        </span>
      </div>
      <div className="mt-auto w-full pt-8 transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]">
        {site.full ? (
          <div className="relative mx-auto w-[92%] max-w-[44rem] pb-10 md:pb-12">
            <div>
              <Laptop site={site} sizes="(max-width: 767px) 95vw, 600px" />
            </div>
            {site.phone && (
              <div className="phone-pop absolute bottom-7 right-[3%] w-[20%] max-w-[8.5rem] md:bottom-8">
                <Phone site={site} sizes="(max-width: 767px) 22vw, 136px" alt="" />
              </div>
            )}
          </div>
        ) : site.phone ? (
          <div className="mx-auto h-[20rem] w-[58%] max-w-[17rem] overflow-hidden md:h-[25rem]">
            <Phone site={site} sizes="272px" />
          </div>
        ) : site.logoUrl ? (
          <div className="relative h-[20rem] md:h-[25rem]">
            <Image src={optimizeImageUrl(site.logoUrl, 600)} alt={`${site.name} logo`} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain p-14" />
          </div>
        ) : null}
      </div>
    </a>
  );
}

export function SiteGrid({ sites }: { sites: SiteItem[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {sites.map((site, i) => (
        <li key={site.id} className={`reveal ${sites.length % 2 && i === sites.length - 1 ? 'md:col-span-2' : ''}`} style={{ '--i': i % 2 } as React.CSSProperties}>
          <SiteCard site={site} />
        </li>
      ))}
    </ul>
  );
}
