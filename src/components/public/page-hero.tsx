import React from 'react';
import Words from '@/components/public/words';

/** Opening of the inner pages. */
export default function PageHero({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <section className="wrap pb-12 pt-16 text-center md:pb-20 md:pt-28">
      <h1 className="display display-xl settle-words mx-auto max-w-5xl"><Words text={title} /></h1>
      {description && (
        <p className="settle mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-[1.3125rem]" style={{ '--i': 1 } as React.CSSProperties}>
          {description}
        </p>
      )}
      {children && <div className="settle mt-8 flex justify-center" style={{ '--i': 2 } as React.CSSProperties}>{children}</div>}
    </section>
  );
}
