import React from 'react';
import Link from 'next/link';
import type { WorkItem } from '@/lib/projects';
import { imgSrc } from '@/lib/image-url';

export default function WorkTile({ item, className = '', width = 800 }: { item: WorkItem; className?: string; width?: number }) {
  return (
    <Link href={`/work/${item.slug}`} className={`tile group block ${className}`}>
      <img
        src={imgSrc(item.cover, width)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]"
      />
      <span className="absolute inset-x-3 bottom-3 flex md:inset-x-4 md:bottom-4">
        <span className="tone-paper glass rounded-2xl px-3.5 py-2 text-[0.8125rem] font-medium leading-snug md:px-4 md:text-[0.9375rem]">{item.title}</span>
      </span>
    </Link>
  );
}
