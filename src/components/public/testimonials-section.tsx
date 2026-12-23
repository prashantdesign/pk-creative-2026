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
    <section id="testimonials" className="tone-sky band">
      <div className="wrap">
        <SectionHeader title={content?.testimonialsSectionTitle || 'What clients say'} />
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name + t.content} className="border-t-2 border-foreground pt-6">
              <blockquote className="font-headline text-2xl font-bold leading-snug tracking-tight">&ldquo;{t.content}&rdquo;</blockquote>
              <figcaption className="mt-5 font-bold">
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
