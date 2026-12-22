import React from 'react';
import Image from 'next/image';
import type { SiteContent, TeamMember } from '@/types';
import { COPY, ownImage, plain } from '@/lib/copy';
import { optimizeImageUrl } from '@/lib/image-url';

export default function AboutSection({ content, founder }: { content: SiteContent | null; founder?: TeamMember }) {
  const photo = ownImage(content?.aboutImageUrl) || founder?.photoUrl;
  const name = founder?.name || 'Prashant Kumar';

  return (
    <section id="about" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-[2fr_3fr] md:gap-16 md:px-6">
        {photo && (
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl bg-background">
            <Image src={optimizeImageUrl(photo, 800)} alt={`${name}, founder of PK Creative`} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          </div>
        )}
        <div>
          <h2 className="font-headline text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">Who you'll work with</h2>
          <p className="mt-6 max-w-xl whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
            {plain(content?.aboutText, COPY.aboutText)}
          </p>
          <p className="mt-6 font-medium text-foreground">
            {name}
            <span className="font-normal text-muted-foreground"> · {founder?.designation || 'Founder'}</span>
          </p>
          {/* Only figures entered in the admin panel are shown */}
          {!!content?.stats?.length && (
            <dl className="mt-8 flex flex-wrap gap-10">
              {content.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="font-headline text-3xl font-semibold text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
