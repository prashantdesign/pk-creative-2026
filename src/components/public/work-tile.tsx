import React from 'react';
import Link from 'next/link';
import type { WorkItem } from '@/lib/projects';
import { imgSrc } from '@/lib/image-url';

export default function WorkTile({ item, className = '', width = 800 }: { item: WorkItem; className?: string; width?: number }) {
  return (
    <Link href={`/work/${item.slug}`} className="group block">
      <span className={`tile block ${className}`}>
        <img
          src={imgSrc(item.cover, width)}
          alt=""
          loading="lazy"
          decoding="async"
          className="zoom-out absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]"
        />
      </span>
      <span className="mt-3 block px-1 text-[0.9375rem] font-medium leading-snug group-hover:text-primary md:mt-4 md:text-[1.0625rem]">{item.title}</span>
    </Link>
  );
}
