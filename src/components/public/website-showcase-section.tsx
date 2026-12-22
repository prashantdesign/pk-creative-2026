import React from 'react';
import Image from 'next/image';
import type { SiteContent, WebsiteProject } from '@/types';
import { optimizeImageUrl } from '@/lib/image-url';
import SectionHeader from '@/components/public/section-header';

/** Screenshots kept in /public/work, one per site. Add a file here when a new site launches. */
const SCREENSHOTS = [
  'captainsofjawai.com',
  'jawaimumal.com',
  'mahanaad.in',
  'pk.pkcreative.in',
];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function SiteCard({ site, first }: { site: WebsiteProject; first: boolean }) {
  const host = hostOf(site.url);
  return (
    <a href={site.url} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-secondary">
        {SCREENSHOTS.includes(host) ? (
          <Image
            src={`/work/${host}.webp`}
            alt={`Home page of ${site.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={first}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : site.logoUrl ? (
          <Image src={optimizeImageUrl(site.logoUrl, 600)} alt={`${site.name} logo`} fill sizes="50vw" className="object-contain p-12" />
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-headline text-xl font-semibold text-foreground group-hover:text-primary">{site.name}</h3>
        <span className="text-sm text-muted-foreground">{host} ↗</span>
      </div>
    </a>
  );
}

export default function WebsiteShowcaseSection({ content, sites }: { content: SiteContent | null; sites: WebsiteProject[] }) {
  if (sites.length === 0) return null;

  // Sites on our own domain are shown separately from client work
  const own = sites.filter((s) => hostOf(s.url).endsWith('pkcreative.in'));
  const clients = sites.filter((s) => !own.includes(s));

  return (
    <section id="websites" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader title={content?.websiteShowcaseTitle || "Websites we've built"} />
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {clients.map((site, i) => (
            <SiteCard key={site.id} site={site} first={i < 2} />
          ))}
        </div>
        {own.length > 0 && (
          <>
            <h3 className="mb-6 mt-16 text-sm font-semibold text-muted-foreground">Our own sites</h3>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {own.map((site) => (
                <SiteCard key={site.id} site={site} first={false} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
