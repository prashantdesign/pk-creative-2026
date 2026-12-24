import React from 'react';
import type { SiteContent } from '@/types';
import SectionHeader from '@/components/public/section-header';

const SAMPLE_QUOTES = [
  'PK Creative completely transformed our online presence.',
  'Their branding work was phenomenal.',
  'Professional, creative, and highly dedicated. The new website they developed for us',
];

function isSampleTestimonial(quote: string) {
  return SAMPLE_QUOTES.some((sample) => quote.trim().startsWith(sample));
}

export default function TestimonialsSection({ content }: { content: SiteContent | null }) {
  // Never publish the sample quotes that earlier demo seeding saved to the database
  const testimonials = content?.testimonials?.filter((t) => !isSampleTestimonial(t.content));
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="band">
      <div className="wrap">
        <SectionHeader title={content?.testimonialsSectionTitle || 'What clients say'} center />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name + t.content} className="tile reveal p-8 md:p-10">
              <blockquote className="display text-2xl !leading-snug">&ldquo;{t.content}&rdquo;</blockquote>
              <figcaption className="mt-6 font-semibold">
                {t.name}
                {t.role?.trim() && <span className="block font-normal text-muted-foreground">{t.role}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
