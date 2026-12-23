import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection({ faqs, title = 'Questions people ask' }: { faqs: { question: string; answer: string }[]; title?: string }) {
  return (
    <section id="faq" className="band">
      <div className="wrap max-w-[56rem]">
        <h2 className="display display-lg reveal mb-8 text-center md:mb-12">{title}</h2>
        <div className="reveal border-t border-border">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold leading-snug tracking-[-0.01em] md:text-[1.3125rem] [&::-webkit-details-marker]:hidden">
                {f.question}
                <ChevronDown aria-hidden className="h-6 w-6 shrink-0 text-muted-foreground transition-transform duration-500 ease-out-expo group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl whitespace-pre-line pb-7 text-[1.0625rem] leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
