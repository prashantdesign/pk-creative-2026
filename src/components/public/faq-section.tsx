import React from 'react';

export default function FAQSection({ faqs, title = 'Questions people ask' }: { faqs: { question: string; answer: string }[]; title?: string }) {
  return (
    <section id="faq" className="band bg-background">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="display display-lg lg:sticky lg:top-28 lg:self-start">{title}</h2>
        <div className="border-t-2 border-foreground">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold leading-snug hover:text-primary md:text-xl [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden className="relative h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45">
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current" />
                </span>
              </summary>
              <p className="max-w-2xl whitespace-pre-line pb-6 text-[1.0625rem] leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
