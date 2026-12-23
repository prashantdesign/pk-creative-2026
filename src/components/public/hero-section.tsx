import React from 'react';
import Words from '@/components/public/words';
import { WhatsAppIcon } from '@/components/public/icons';
import Image from 'next/image';
import type { SiteContent } from '@/types';
import type { SiteItem } from '@/lib/sites';
import { COPY, ownImage, plain, whatsappHref } from '@/lib/copy';
import { optimizeImageUrl } from '@/lib/image-url';
import { Laptop, Phone } from '@/components/public/frames';

/**
 * Headline first; then, as you scroll, the laptop rises to fill the screen, the client's page scrolls
 * inside it and two phones slide in. All of it is CSS (see .stage-live in globals.css).
 */
export default function HeroSection({ content, sites }: { content: SiteContent | null; sites: SiteItem[] }) {
  const media = ownImage(content?.heroMediaUrl);
  const whatsapp = whatsappHref(content);
  const full = sites.filter((s) => s.full);
  const main = full.find((s) => s.host === 'jawaimumal.com') || full[0];
  const phones = full.filter((s) => s !== main && s.phone).slice(0, 2);

  const copy = (
    <div className="stage-copy wrap">
      <h1 className="display display-xl settle-words mx-auto max-w-5xl"><Words text={plain(content?.heroTitle, COPY.heroTitle)} /></h1>
      <p className="settle mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground md:text-[1.3125rem]" style={{ '--i': 1 } as React.CSSProperties}>
        {plain(content?.heroSubtitle, COPY.heroSubtitle)}
      </p>
      <div className="settle mt-7 flex flex-wrap justify-center gap-2 md:gap-3" style={{ '--i': 2 } as React.CSSProperties}>
        <a href="#contact" className="btn btn-solid !px-4 !text-[0.9375rem] md:!px-6 md:!text-[1.0625rem]">Get a free quote</a>
        {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line !px-4 !text-[0.9375rem] md:!px-6 md:!text-[1.0625rem]"><WhatsAppIcon /> WhatsApp me</a>}
      </div>
    </div>
  );

  // A picture or video set in the admin panel replaces the laptop
  if (media || !main) {
    return (
      <section id="home" className="pb-20">
        {copy}
        {media && (
          <div className="wrap mt-14">
            <div className="tile grow aspect-video">
              {media.toLowerCase().includes('.mp4') ? (
                <video src={media} autoPlay loop muted playsInline className="h-full w-full object-cover" />
              ) : (
                <Image src={optimizeImageUrl(media, 1600)} alt="Work by PK Creative" fill sizes="(max-width: 1280px) 100vw, 1200px" priority className="object-cover" />
              )}
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section id="home" className={content?.areAnimationsEnabled === false ? undefined : 'stage-live'}>
      <div className="stage-pin">
        {copy}
        <div className="stage-show">
          <div className="stage-screen">
            <Laptop site={main} sizes="(max-width: 767px) 100vw, 1000px" priority />
          </div>
          {phones.map((site, i) => (
            <div key={site.host} className={`stage-phone ${i === 0 ? 'stage-phone-l' : 'stage-phone-r'}`}>
              <Phone site={site} sizes="(max-width: 767px) 28vw, 220px" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
