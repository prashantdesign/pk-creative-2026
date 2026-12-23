'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BUTTON = 'flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-foreground transition-[transform,opacity] duration-300 active:scale-90 disabled:opacity-40';

/** Sideways gallery: swipe, trackpad, keyboard focus or the arrows. */
export default function Rail({ label, children }: { label: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const move = (step: number) => {
    const el = list.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: step * (card.offsetWidth + 20), behavior: 'smooth' });
  };

  return (
    <div role="group" aria-label={label} className="reveal">
      <ul ref={list} className="rail">{children}</ul>
      <div className="wrap mt-6 flex justify-center gap-3">
        <button type="button" className={BUTTON} onClick={() => move(-1)} disabled={edge.start} aria-label="Previous"><ChevronLeft className="h-6 w-6" /></button>
        <button type="button" className={BUTTON} onClick={() => move(1)} disabled={edge.end} aria-label="Next"><ChevronRight className="h-6 w-6" /></button>
      </div>
    </div>
  );
}
