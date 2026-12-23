import React from 'react';

/** Splits a heading so its words come into focus one after another (`.word` in globals.css). */
export default function Words({ text }: { text: string }) {
  return (
    <>
      {text.trim().split(/\s+/).map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <span className="word" style={{ '--w': i } as React.CSSProperties}>{w}</span>
        </React.Fragment>
      ))}
    </>
  );
}
