import React from 'react';

interface PageHeroProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

/** Shared banner for inner pages. Server-rendered and visible on first paint (good for LCP). */
export default function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="bg-background pb-8 pt-12 sm:pb-12 sm:pt-20">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="max-w-4xl font-headline text-4xl font-semibold tracking-tight text-foreground text-balance sm:text-6xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
