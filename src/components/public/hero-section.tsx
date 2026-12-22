import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import { COPY, ownImage, plain, whatsappHref } from '@/lib/copy';
import { optimizeImageUrl } from '@/lib/image-url';

const HeroSection = ({ content }: { content: SiteContent | null }) => {
  const media = ownImage(content?.heroMediaUrl);
  const whatsapp = whatsappHref(content);

  return (
    <section id="home" className="bg-background pb-4 pt-12 sm:pt-20">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="max-w-4xl font-headline text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {plain(content?.heroTitle, COPY.heroTitle)}
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {plain(content?.heroSubtitle, COPY.heroSubtitle)}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-medium text-primary-foreground hover:brightness-110"
            >
              Get a free quote
            </Link>
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-lg border border-foreground/25 px-6 font-medium text-foreground hover:border-foreground"
              >
                WhatsApp me
              </a>
            )}
          </div>
        </div>

        {media && (
          <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-xl bg-secondary">
            {media.toLowerCase().includes('.mp4') ? (
              <video src={media} autoPlay loop muted playsInline className="h-full w-full object-cover" />
            ) : (
              <Image src={optimizeImageUrl(media, 1600)} alt="Work by PK Creative" fill sizes="100vw" priority className="object-cover" />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
