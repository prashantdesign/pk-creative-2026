import React from 'react';
import Image from 'next/image';
import type { SiteContent, TeamMember } from '@/types';
import { COPY, ownImage, plain } from '@/lib/copy';
import { optimizeImageUrl } from '@/lib/image-url';

export default function AboutSection({ content, founder, heading = "Who you'll work with" }: { content: SiteContent | null; founder?: TeamMember; heading?: string }) {
  const photo = ownImage(content?.aboutImageUrl) || founder?.photoUrl;
  const name = founder?.name || 'Prashant Kumar';

  return (
    <section id="about" className="band bg-background">
      <div className={`wrap grid items-center gap-x-16 gap-y-10 ${photo ? 'md:grid-cols-[5fr_7fr]' : ''}`}>
        {photo && (
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-secondary">
            <Image src={optimizeImageUrl(photo, 1000)} alt={`${name}, founder of PK Creative`} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          </div>
        )}
        <div>
          <h2 className="display display-lg">{heading}</h2>
          <p className="mt-6 max-w-2xl whitespace-pre-line text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            {plain(content?.aboutText, COPY.aboutText)}
          </p>
          <p className="mt-8 text-lg font-bold">
            {name}
            <span className="block font-normal text-muted-foreground">{founder?.designation || 'Founder'}, PK Creative</span>
          </p>
          {/* Only figures entered in the admin panel are shown */}
          {!!content?.stats?.length && (
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
              {content.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="display display-lg">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
