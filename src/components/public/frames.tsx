import React from 'react';
import Image from 'next/image';
import type { SiteItem } from '@/lib/sites';

const FULL = { width: 960, height: 3300 };
const PHONE = { width: 520, height: 1125 };

export function BrowserFrame({
  site,
  sizes,
  priority,
  className = 'aspect-[16/10.5]',
}: {
  site: Pick<SiteItem, 'host' | 'name' | 'full'>;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden>
        <i /><i /><i />
        <span>{site.host}</span>
      </div>
      <div className={`frame-view ${className}`}>
        <Image src={site.full!} alt={`${site.name} website`} {...FULL} sizes={sizes} priority={priority} draggable={false} />
      </div>
    </div>
  );
}

export function PhoneFrame({
  site,
  sizes,
  priority,
  alt,
}: {
  site: Pick<SiteItem, 'name' | 'phone'>;
  sizes: string;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <div className="phone">
      <Image src={site.phone!} alt={alt ?? `${site.name} website on a phone`} {...PHONE} sizes={sizes} priority={priority} draggable={false} className="block h-auto w-full" />
    </div>
  );
}
