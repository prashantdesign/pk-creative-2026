import React from 'react';

/** A numbered sequence: how a project runs. */
export default function Steps({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 md:gap-5 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="tile spot reveal p-7" style={{ '--i': i } as React.CSSProperties}>
          <span aria-hidden className="display block text-5xl text-primary">{i + 1}</span>
          <h3 className="display mt-10 text-[1.375rem]">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{s.description}</p>
        </li>
      ))}
    </ol>
  );
}
