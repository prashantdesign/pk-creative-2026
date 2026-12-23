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
    <section id="testimonials" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader title={content?.testimonialsSectionTitle || 'What clients say'} />
        <div className="grid gap-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name + t.content} className="border-l-2 border-primary pl-6">
              <blockquote className="text-lg leading-relaxed text-foreground">&ldquo;{t.content}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-foreground">
                {t.name}
                {t.role?.trim() && <span className="font-normal text-muted-foreground"> · {t.role}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
