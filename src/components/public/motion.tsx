'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Fades `.reveal` elements in as they reach the screen. Only elements still below the fold are ever
 * hidden, so nothing flashes on load and the page is complete without JavaScript.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          // Also show anything jumped past, e.g. by a link to a section further down
          if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
          e.target.removeAttribute('data-wait');
          seen.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    const waiting = Array.from(document.querySelectorAll('.reveal')).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    waiting.forEach((el) => {
      el.setAttribute('data-wait', '');
      seen.observe(el);
    });
    return () => {
      seen.disconnect();
      waiting.forEach((el) => el.removeAttribute('data-wait'));
    };
  }, [pathname]);

  return null;
}
