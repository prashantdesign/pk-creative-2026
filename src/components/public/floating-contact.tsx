'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from '@/components/public/icons';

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
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
