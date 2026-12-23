'use client';

import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { imgSrc } from '@/lib/image-url';

export interface LightboxImage {
  src: string;
  alt: string;
}

const BUTTON = 'flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 disabled:invisible';

/** Full-screen viewer. The native dialog supplies the focus trap, Escape and the inert page behind. */
export default function Lightbox({ images, index, onChange }: { images: LightboxImage[]; index: number | null; onChange: (index: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeFrom = useRef<number | null>(null);
  const open = index !== null;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.body.style.overflow = 'hidden';
    }
    if (!open && el.open) el.close();
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (step: number) => {
    if (index === null) return;
    const next = index + step;
    if (next >= 0 && next < images.length) onChange(next);
  };

  const image = index !== null ? images[index] : null;

  return (
    <dialog
      ref={dialog}
      aria-label="Image viewer"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      onPointerDown={(e) => (swipeFrom.current = e.clientX)}
      onPointerUp={(e) => {
        const dx = swipeFrom.current === null ? 0 : e.clientX - swipeFrom.current;
        swipeFrom.current = null;
        if (Math.abs(dx) > 60) go(dx > 0 ? -1 : 1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none touch-pan-y bg-[#0e0a17] p-0 text-white backdrop:bg-black"
    >
      {image && index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 p-3 md:p-5">
            <p className="min-w-0 truncate pl-1 font-medium" aria-live="polite">
              {image.alt} <span className="text-white/65">({index + 1} of {images.length})</span>
            </p>
            <button type="button" className={`${BUTTON} shrink-0`} onClick={() => onChange(null)} aria-label="Close">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative mx-3 min-h-0 flex-1 md:mx-24" onClick={() => onChange(null)}>
            {/* The thumbnail is already loaded, so something shows while the full size arrives */}
            <img key={`thumb-${image.src}`} src={imgSrc(image.src, 640)} alt="" className="absolute inset-0 h-full w-full object-contain" />
            <img key={image.src} src={imgSrc(image.src, 1536)} alt={image.alt} draggable={false} className="absolute inset-0 h-full w-full object-contain" />
          </div>
          <div className="flex justify-center gap-4 p-4">
            <button type="button" className={BUTTON} onClick={() => go(-1)} disabled={index === 0} aria-label="Previous image">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" className={BUTTON} onClick={() => go(1)} disabled={index === images.length - 1} aria-label="Next image">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
