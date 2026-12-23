import React from 'react';
import Words from '@/components/public/words';

/** Closing invitation on inner pages. */
export default function CtaBand({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="tone-violet expand band text-center">
      <div className="wrap reveal by-word">
        <h2 className="display display-lg mx-auto max-w-3xl"><Words text={title} /></h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
