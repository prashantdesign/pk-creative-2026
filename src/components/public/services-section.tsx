import React from 'react';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import { OLD_HEADINGS, SERVICES } from '@/lib/copy';
import SectionHeader from '@/components/public/section-header';

export default function ServicesSection({ content }: { content: SiteContent | null }) {
  return (
    <section id="services" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader title={OLD_HEADINGS[content?.servicesSectionTitle || ''] || content?.servicesSectionTitle || 'Services'} />
        <ul className="border-t border-foreground/15">
          {SERVICES.map((s) => (
            <li key={s.href} className="border-b border-foreground/15">
              <Link href={s.href} className="group grid gap-1 py-5 md:grid-cols-[1fr_2fr_auto] md:items-baseline md:gap-8">
                <h3 className="font-headline text-2xl font-semibold text-foreground group-hover:text-primary">{s.title}</h3>
                <p className="text-muted-foreground">{s.text}</p>
                <span aria-hidden className="hidden text-muted-foreground group-hover:text-primary md:block">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
