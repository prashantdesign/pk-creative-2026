import React from 'react';
import type { SiteContent, TeamMember } from '@/types';
import { COPY, plain } from '@/lib/copy';
import LitText from '@/components/public/lit-text';

export default function AboutSection({ content, founder, heading = "Who you'll work with" }: { content: SiteContent | null; founder?: TeamMember; heading?: string }) {
  return (
    <section id="about" className="tone-ink expand band">
      <div className="wrap max-w-[64rem]">
        <h2 className="text-xl font-semibold text-muted-foreground md:text-2xl">{heading}</h2>
        <LitText text={plain(content?.aboutText, COPY.aboutText)} className="mt-6 text-[clamp(1.75rem,4.2vw,3.25rem)] font-semibold leading-[1.18] tracking-[-0.025em]" />
        <p className="mt-10 text-lg font-semibold">
          {founder?.name || 'Prashant Kumar'}
          <span className="block font-normal text-muted-foreground">{founder?.designation || 'Founder'}, PK Creative</span>
        </p>
        {/* Only figures entered in the admin panel are shown */}
        {!!content?.stats?.length && (
          <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-8">
            {content.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="display display-lg">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
