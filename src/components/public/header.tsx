'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/logo';

const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header({ siteName, logoUrl }: { siteName?: string; logoUrl?: string }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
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

  // On the home page the form is further down the same page
  const quote = pathname === '/' ? '#contact' : '/contact';
  const isCurrent = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <>
      <header className={`sticky top-0 z-50 border-b transition-[border-color] duration-500 ${isOpen ? 'border-transparent bg-background' : `glass ${isScrolled ? 'border-foreground/10' : 'border-transparent'}`}`}>
        <div className="wrap flex h-[3.25rem] items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center" aria-label="PK Creative home">
            <Logo className="!text-xl !font-semibold" siteName={siteName} logoUrl={logoUrl} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
                className="inline-flex min-h-11 items-center px-4 text-[0.875rem] text-foreground/80 transition-colors hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link href={quote} className="btn btn-solid ml-3 !min-h-8 !px-4 !text-[0.8125rem]">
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
            <span aria-hidden className="relative block h-2.5 w-5">
              <span className={`absolute inset-x-0 top-0 h-[1.5px] rounded bg-current transition-transform duration-300 ${isOpen ? 'translate-y-[4.25px] rotate-45' : ''}`} />
              <span className={`absolute inset-x-0 bottom-0 h-[1.5px] rounded bg-current transition-transform duration-300 ${isOpen ? '-translate-y-[4.25px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`fixed inset-0 bg-background z-40 flex flex-col justify-between overflow-y-auto pb-8 pt-20 transition-[opacity,visibility] duration-300 md:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-col">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ transitionDelay: isOpen ? `${60 + i * 50}ms` : '0ms' }}
              onClick={() => setIsOpen(false)}
              className={`display py-3 text-[2rem] transition-[transform,opacity] duration-500 ease-out-expo ${isOpen ? '' : '-translate-y-4 opacity-0'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="wrap mt-8">
          <Link href={quote} onClick={() => setIsOpen(false)} className="btn btn-solid w-full">
            Get a free quote
          </Link>
        </div>
      </div>
    </>
  );
}
