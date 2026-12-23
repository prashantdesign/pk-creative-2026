import React from 'react';

/** A numbered sequence: how a project runs. */
export default function Steps({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="border-t-2 border-foreground pt-4">
          <span aria-hidden className="display block text-5xl text-primary md:text-6xl">{i + 1}</span>
          <h3 className="mt-5 font-headline text-xl font-extrabold tracking-tight">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{s.description}</p>
        </li>
      ))}
    </ol>
  );
}
