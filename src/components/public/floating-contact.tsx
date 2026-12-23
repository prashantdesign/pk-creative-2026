'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/** WhatsApp shortcut. Appears after the first scroll and steps aside while the contact form is on screen. */
export default function FloatingContact({ whatsapp }: { whatsapp?: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const hidden = !whatsapp || !!pathname?.startsWith('/pk-admin');

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    setAtForm(false);
    const form = document.getElementById('contact');
    const seen = new IntersectionObserver(([entry]) => setAtForm(entry.isIntersecting), { rootMargin: '0px 0px -25% 0px' });
    if (form) seen.observe(form);
    return () => {
      window.removeEventListener('scroll', onScroll);
      seen.disconnect();
    };
  }, [hidden, pathname]);

  if (hidden) return null;

  const visible = scrolled && !atForm;
  const href = whatsapp!.startsWith('http')
    ? whatsapp
    : `https://wa.me/${whatsapp!.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Prashant, I would like to discuss a project.')}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PK Creative on WhatsApp"
      tabIndex={visible ? undefined : -1}
      aria-hidden={!visible}
      className={`fixed right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-[transform,opacity,visibility] duration-300 ease-out-expo hover:scale-105 sm:right-6 ${
        visible ? 'visible opacity-100' : 'invisible translate-y-6 scale-75 opacity-0'
      }`}
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.2 4.23-9.42 9.42-9.42 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.76 6.67c0 5.19-4.23 9.41-9.43 9.41m8.02-17.43A11.27 11.27 0 0 0 12.05.75C5.8.75.71 5.84.71 12.08c0 2 .52 3.95 1.52 5.67L.62 23.63l6.03-1.58a11.33 11.33 0 0 0 5.4 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.33-8.02" />
      </svg>
    </a>
  );
}
