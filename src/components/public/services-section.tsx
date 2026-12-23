import React from 'react';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import { OLD_HEADINGS, SERVICES } from '@/lib/copy';
import SectionHeader from '@/components/public/section-header';

export function ServiceRows({ services, heading: Heading = 'h3' }: { services: { title: string; href: string; text: string }[]; heading?: 'h2' | 'h3' }) {
  return (
    <ul className="border-t-2 border-foreground">
      {services.map((s) => (
        <li key={s.href} className="border-b-2 border-foreground">
          <Link
            href={s.href}
            className="group grid gap-x-8 gap-y-1 py-5 transition-[padding,background-color] duration-300 ease-out-expo hover:bg-foreground hover:px-5 hover:text-background md:grid-cols-[1.1fr_1fr_auto] md:items-center md:py-6"
          >
            <Heading className="display display-lg !text-[clamp(1.75rem,3.6vw,3.25rem)] !text-inherit">{s.title}</Heading>
            <p className="max-w-md text-muted-foreground group-hover:text-background md:text-lg">{s.text}</p>
            <span aria-hidden className="hidden text-3xl transition-transform duration-300 ease-out-expo group-hover:translate-x-1 md:block">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ServicesSection({ content }: { content: SiteContent | null }) {
  const title = content?.servicesSectionTitle || '';
  return (
    <section id="services" className="tone-lilac band">
      <div className="wrap">
        <SectionHeader title={OLD_HEADINGS[title] || title || 'Services'} />
        <ServiceRows services={SERVICES} />
      </div>
    </section>
  );
}
