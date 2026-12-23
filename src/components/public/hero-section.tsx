import React from 'react';
import Image from 'next/image';
import type { SiteContent } from '@/types';
import type { SiteItem } from '@/lib/sites';
import type { WorkItem } from '@/lib/projects';
import { COPY, ownImage, plain, whatsappHref } from '@/lib/copy';
import { optimizeImageUrl } from '@/lib/image-url';
import Desk, { type DeskPiece } from '@/components/public/desk';
import { cutoutPiece, sitePiece } from '@/components/public/desk-pieces';

export default function HeroSection({ content, sites, items }: { content: SiteContent | null; sites: SiteItem[]; items: WorkItem[] }) {
  const media = ownImage(content?.heroMediaUrl);
  const whatsapp = whatsappHref(content);
  const site = (host: string) => sites.find((s) => s.host === host);
  const main = site('jawaimumal.com');
  const small = site('lordsofjawai.com');

  const pieces = [
    cutoutPiece('parijaat', { at: { x: 73, y: 0, w: 25 }, phone: { x: 70, y: 0, w: 27 }, rotate: 5 }, items),
    main && sitePiece(main, 'browser', { at: { x: 5, y: 10, w: 74 }, phone: { x: 3, y: 9, w: 75 }, rotate: -2 }, true),
    cutoutPiece('tee', { at: { x: 58, y: 38, w: 42 }, phone: { x: 55, y: 40, w: 44 }, rotate: 7 }, items),
    small && sitePiece(small, 'phone', { at: { x: 0, y: 36, w: 18.5 }, phone: { x: 0, y: 40, w: 20 }, rotate: -7 }),
    cutoutPiece('orange', { at: { x: 23, y: 41, w: 28 }, phone: { x: 25, y: 43, w: 29 }, rotate: 5 }, items, true),
  ].filter(Boolean) as DeskPiece[];

  return (
    <section id="home" className="tone-violet overflow-clip">
      <div className="wrap grid items-center gap-x-6 gap-y-10 pb-10 pt-8 md:pb-16 md:pt-10 lg:grid-cols-[minmax(0,9fr)_minmax(0,12fr)]">
        <div>
          <h1 className="display display-xl">{plain(content?.heroTitle, COPY.heroTitle)}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
            {plain(content?.heroSubtitle, COPY.heroSubtitle)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-solid">Get a free quote</a>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">WhatsApp me</a>
            )}
          </div>
        </div>

        {/* A picture or video set in the admin panel replaces the desk */}
        {media ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
            {media.toLowerCase().includes('.mp4') ? (
              <video src={media} autoPlay loop muted playsInline className="h-full w-full object-cover" />
            ) : (
              <Image src={optimizeImageUrl(media, 1600)} alt="Work by PK Creative" fill sizes="(max-width: 1023px) 100vw, 52vw" priority className="object-cover" />
            )}
          </div>
        ) : (
          <div>
            <Desk drop pieces={pieces} className="aspect-[100/86] lg:-mr-6 lg:aspect-[100/82]" />
            <p className="mt-4 text-center text-[0.9375rem] text-muted-foreground">All real projects. Pick one up and move it.</p>
          </div>
        )}
      </div>
    </section>
  );
}
