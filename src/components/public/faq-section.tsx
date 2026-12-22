import React from 'react';
import { HOME_FAQS } from '@/lib/seo';
import SectionHeader from '@/components/public/section-header';

export default function FAQSection() {
  return (
    <section id="faq" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader title="Questions people ask" />
        <div className="max-w-3xl border-t border-border">
          {HOME_FAQS.map((item) => (
            <details key={item.question} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-foreground hover:text-primary [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden className="text-2xl leading-none text-muted-foreground group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
