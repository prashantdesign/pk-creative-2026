import React from 'react';

/** Closing invitation on inner pages. */
export default function CtaBand({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="tone-violet band text-center">
      <div className="wrap reveal">
        <h2 className="display display-lg mx-auto max-w-3xl">{title}</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
