import React from 'react';

interface PageHeroProps {
  title: string;
  description?: string;
  /** Match the `tone` given to SiteShell so the header and hero read as one colour field */
  tone?: 'page' | 'violet' | 'lilac' | 'orange' | 'sky' | 'ink';
  children?: React.ReactNode;
}

/** Opening of the inner pages. Server-rendered and visible on first paint. */
export default function PageHero({ title, description, tone = 'page', children }: PageHeroProps) {
  return (
    <section className={`tone-${tone} pb-12 pt-10 md:pb-20 md:pt-16`}>
      <div className="wrap">
        <h1 className="display text-balance text-[clamp(2.75rem,7.5vw,6.5rem)]">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
