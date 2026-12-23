import React from 'react';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import type { SiteItem } from '@/lib/sites';
import { OLD_HEADINGS } from '@/lib/copy';
import SectionHeader from '@/components/public/section-header';
import SiteCard from '@/components/public/site-card';
import Rail from '@/components/public/rail';

export default function WebsiteShowcaseSection({ content, sites }: { content: SiteContent | null; sites: SiteItem[] }) {
  const clients = sites.filter((s) => !s.own);
  if (clients.length === 0) return null;
  const title = content?.websiteShowcaseTitle || '';

  return (
    <section id="websites" className="band">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-10 md:pb-14">
        <SectionHeader title={OLD_HEADINGS[title] || title || 'Recent websites'} className="!mb-0" />
        <Link href="/work" className="more min-h-11">See all work</Link>
      </div>
      <Rail label="Recent websites">
        {clients.map((site) => (
          <li key={site.id} className="w-[min(84vw,38rem)]">
            <SiteCard site={site} />
          </li>
        ))}
      </Rail>
    </section>
  );
}
