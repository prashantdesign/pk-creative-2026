'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/logo';
import type { Tone } from '@/components/public/site-shell';

const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header({ tone = 'page', siteName, logoUrl }: { tone?: Tone; siteName?: string; logoUrl?: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsOpen(false);
      toggle.current?.focus();
    };
    // The menu only exists on small screens, so close it if the window grows past them
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => wide.matches && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [isOpen]);

  const ground = isOpen ? 'tone-violet' : isScrolled ? 'tone-page border-border' : `tone-${tone}`;
  const isCurrent = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <>
      <header className={`sticky top-0 z-50 border-b border-transparent transition-colors duration-300 ${ground}`}>
        <div className="wrap flex h-16 items-center justify-between md:h-[4.5rem]">
          <Link href="/" className="flex min-h-11 items-center" aria-label="PK Creative home">
            <Logo siteName={siteName} logoUrl={logoUrl} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
                className="inline-flex min-h-11 items-center px-3.5 font-medium underline-offset-8 decoration-2 hover:underline aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/#contact" className="btn btn-solid ml-3 !min-h-11 !px-5 !text-[0.9375rem]">
              Get a free quote
            </Link>
          </nav>

          <button
            ref={toggle}
            type="button"
            className="-mr-2 flex h-12 w-12 items-center justify-center md:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span aria-hidden className="relative block h-3.5 w-6">
              <span className={`absolute inset-x-0 top-0 h-[2.5px] rounded bg-current transition-transform duration-300 ${isOpen ? 'translate-y-[5.5px] rotate-45' : ''}`} />
              <span className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded bg-current transition-transform duration-300 ${isOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`tone-violet fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto pb-8 pt-20 transition-[opacity,visibility] duration-200 md:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-col">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="display border-b border-border py-4 text-5xl"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="wrap mt-8">
          <Link href="/#contact" onClick={() => setIsOpen(false)} className="btn btn-solid w-full">
            Get a free quote
          </Link>
        </div>
      </div>
    </>
  );
}
