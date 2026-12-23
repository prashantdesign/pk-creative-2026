import React from 'react';
import type { SiteContent } from '@/types';
import type { SiteItem } from '@/lib/sites';
import { OLD_HEADINGS } from '@/lib/copy';
import SectionHeader from '@/components/public/section-header';
import { SiteGrid } from '@/components/public/site-card';

export default function WebsiteShowcaseSection({ content, sites }: { content: SiteContent | null; sites: SiteItem[] }) {
  const clients = sites.filter((s) => !s.own);
  if (clients.length === 0) return null;
  const title = content?.websiteShowcaseTitle || '';

  return (
    <section id="websites" className="band bg-background">
      <div className="wrap">
        <SectionHeader title={OLD_HEADINGS[title] || title || 'Recent websites'} />
        <SiteGrid sites={clients} />
      </div>
    </section>
  );
}
