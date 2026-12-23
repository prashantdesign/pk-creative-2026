import React from 'react';
import Image from 'next/image';
import type { SiteItem } from '@/lib/sites';

const FULL = { width: 960, height: 3300 };
const PHONE = { width: 520, height: 1125 };

interface FrameProps {
  site: Pick<SiteItem, 'name' | 'full' | 'phone'>;
  sizes: string;
  priority?: boolean;
  alt?: string;
}

/** A client site on a laptop. The page is a full-length capture, so it can scroll inside the screen. */
export function Laptop({ site, sizes, priority, alt }: FrameProps) {
  return (
    <div className="laptop">
      <div className="laptop-lid">
        <div className="frame-view aspect-[16/10]">
          <Image src={site.full!} alt={alt ?? `${site.name} website on a laptop`} {...FULL} sizes={sizes} priority={priority} />
        </div>
      </div>
      <div className="laptop-base" aria-hidden />
    </div>
  );
}

export function Phone({ site, sizes, priority, alt }: FrameProps) {
  return (
    <div className="phone">
      <div className="phone-body">
        <Image src={site.phone!} alt={alt ?? `${site.name} website on a phone`} {...PHONE} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}
