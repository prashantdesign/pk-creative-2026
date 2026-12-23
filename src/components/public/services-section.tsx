import React from 'react';
import { MoreLabel } from '@/components/public/icons';
import Link from 'next/link';
import { Globe, MessagesSquare, Palette, PenTool, Search, Smartphone, type LucideIcon } from 'lucide-react';
import type { SiteContent } from '@/types';
import { OLD_HEADINGS, SERVICES } from '@/lib/copy';
import SectionHeader from '@/components/public/section-header';

const ICONS: Record<string, LucideIcon> = {
  '/services/website-design-ahmedabad': Globe,
  '/services/website-design-rajasthan': Globe,
  '/services/ui-ux-design': Smartphone,
  '/services/branding': PenTool,
  '/services/graphic-design': Palette,
  '/services/social-media-management': MessagesSquare,
  '/services/seo': Search,
};

export function ServiceTiles({ services, heading: Heading = 'h3' }: { services: { title: string; href: string; text: string }[]; heading?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-6">
      {services.map((s, i) => {
        const Icon = ICONS[s.href] || Globe;
        // Seven tiles: two wide ones on top of a row of three, then two
        const wide = services.length === 7 && (i < 2 || i > 4);
        return (
          <li key={s.href} className={`reveal ${wide ? 'lg:col-span-3' : 'lg:col-span-2'}`} style={{ '--i': i % 3 } as React.CSSProperties}>
            <Link href={s.href} className="tile spot group flex h-full flex-col p-7 transition-transform duration-700 ease-out-expo hover:scale-[1.02] md:p-8">
              <Icon aria-hidden strokeWidth={1.5} className="draw h-10 w-10 text-primary" />
              <Heading className="display display-md mt-10">{s.title}</Heading>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
              <span className="more mt-auto pt-6"><MoreLabel>Learn more<span className="sr-only"> about {s.title}</span></MoreLabel></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function ServicesSection({ content }: { content: SiteContent | null }) {
  const title = content?.servicesSectionTitle || '';
  return (
    <section id="services" className="band">
      <div className="wrap">
        <SectionHeader title={OLD_HEADINGS[title] || title || 'Services'} center />
        <ServiceTiles services={SERVICES} />
      </div>
    </section>
  );
}
