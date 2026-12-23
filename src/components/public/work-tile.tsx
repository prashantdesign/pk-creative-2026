import React from 'react';
import Link from 'next/link';
import type { WorkItem } from '@/lib/projects';
import { imgSrc } from '@/lib/image-url';

export default function WorkTile({ item, className = '', width = 800 }: { item: WorkItem; className?: string; width?: number }) {
  return (
    <Link href={`/work/${item.slug}`} className={`group relative block overflow-hidden bg-secondary ${className}`}>
      <img
        src={imgSrc(item.cover, width)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
      />
      <span className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4">
        <span className="tone-ink inline-block rounded-[0.5rem] px-3 py-1.5 text-sm font-bold leading-snug transition-colors group-hover:bg-primary group-hover:text-primary-foreground md:text-[0.9375rem]">
          {item.title}
        </span>
      </span>
    </Link>
  );
}
