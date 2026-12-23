'use client';

import React, { useEffect, useRef } from 'react';

/** left, top and width in % of the desk's width, so a piece keeps its shape at any size */
type Spot = { x: number; y: number; w: number };

export interface DeskPiece {
  id: string;
  href: string;
  label: string;
  at: Spot;
  /** Position on phones; `false` leaves the piece out there */
  phone: Spot | false;
  rotate?: number;
  node: React.ReactNode;
}

/**
 * A surface with real pieces of work on it. Each piece is a normal link; with a mouse or a finger it
 * can also be picked up and moved. Vertical swipes still scroll the page.
 */
export default function Desk({
  pieces,
  className = '',
  drop = false,
}: {
  pieces: DeskPiece[];
  className?: string;
  /** Pieces drop into place on load */
  drop?: boolean;
}) {
  const root = useRef<HTMLUListElement>(null);
  const top = useRef(pieces.length);

  // The grab cursor only appears once dragging actually works
  useEffect(() => root.current?.setAttribute('data-live', 'true'), []);

  const onPointerDown = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.button !== 0 || !root.current) return;
    const el = e.currentTarget;
    const startX = e.clientX;
    const startY = e.clientY;
    const fromX = parseFloat(el.style.getPropertyValue('--dx')) || 0;
    const fromY = parseFloat(el.style.getPropertyValue('--dy')) || 0;

    // Keep at least part of the piece within reach
    const area = root.current.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const keep = 60;
    const minX = area.left - box.right + keep;
    const maxX = Math.min(area.right, window.innerWidth) - box.left - keep;
    const minY = area.top - box.bottom + keep;
    const maxY = area.bottom - box.top - keep;
    const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

    let moved = false;

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved) {
        if (Math.hypot(dx, dy) < 6) return;
        moved = true;
        el.dataset.held = 'true';
        el.style.zIndex = String(++top.current);
      }
      el.style.setProperty('--dx', `${fromX + clamp(dx, minX, maxX)}px`);
      el.style.setProperty('--dy', `${fromY + clamp(dy, minY, maxY)}px`);
    };

    const onEnd = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      delete el.dataset.held;
      if (!moved) return;
      // Letting go after a drag must not also open the link
      const swallow = (c: MouseEvent) => {
        c.preventDefault();
        c.stopPropagation();
      };
      el.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 60);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
  };

  return (
    <ul ref={root} className={`desk ${className}`} data-drop={drop || undefined}>
      {pieces.map((p, i) => {
        const m = p.phone || p.at;
        const external = p.href.startsWith('http');
        return (
          <li
            key={p.id}
            className="desk-item"
            data-phone={p.phone === false ? 'off' : undefined}
            onPointerDown={onPointerDown}
            onDragStart={(e) => e.preventDefault()}
            style={
              {
                '--x': `${p.at.x}cqw`, '--y': `${p.at.y}cqw`, '--w': `${p.at.w}cqw`,
                '--mx': `${m.x}cqw`, '--my': `${m.y}cqw`, '--mw': `${m.w}cqw`,
                '--r': `${p.rotate ?? 0}deg`, '--i': i, zIndex: i + 1,
              } as React.CSSProperties
            }
          >
            <a
              href={p.href}
              aria-label={p.label}
              className="block"
              draggable={false}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {p.node}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
