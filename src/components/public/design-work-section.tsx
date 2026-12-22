import React from 'react';
import Link from 'next/link';
import type { Project } from '@/types';
import { imgSrc } from '@/lib/image-url';
import SectionHeader from '@/components/public/section-header';

export default function DesignWorkSection({ projects }: { projects: Project[] }) {
  // One tile per job: several entries often share a title
  const seen = new Set<string>();
  const picks = projects
    .filter((p) => {
      const key = p.title?.trim().toLowerCase();
      if (!p.imageUrl || !key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 6);

  if (picks.length === 0) return null;

  return (
    <section id="design-work" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader title="Print, packaging and social" />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-8">
          {picks.map((p) => (
            <li key={p.id}>
              <Link href="/work" className="group block">
                <div className="aspect-square overflow-hidden rounded-xl bg-secondary">
                  <img
                    src={imgSrc(p.imageUrl, 800)}
                    alt={p.title.trim()}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-2 text-sm font-medium text-foreground group-hover:text-primary">{p.title.trim()}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/work" className="mt-10 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">
          See all work
        </Link>
      </div>
    </section>
  );
}
