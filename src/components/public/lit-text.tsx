import React from 'react';

/** Large text whose words light up one after another as it scrolls past. */
export default function LitText({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(/(\s+)/);
  return (
    <p className={`lit whitespace-pre-line ${className}`}>
      {words.map((w, i) => (w.trim() ? <span key={i} style={{ '--p': (i / words.length).toFixed(3) } as React.CSSProperties}>{w}</span> : w))}
    </p>
  );
}
