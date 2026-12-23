'use client';
import React from 'react';
import type { SiteContent } from '@/types';
import { Linkedin, Twitter, Instagram, Mail, ArrowUp } from 'lucide-react';
import Logo from '../logo';
import { SERVICE_LINKS, FOOTER_EXTRA_LINKS } from '@/lib/seo';
import { COPY, addressLines, plain, whatsappHref } from '@/lib/copy';

import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

const Footer = ({ content: initialContent }: { content?: SiteContent | null }) => {
  const firestore = useFirestore();
  const siteContentRef = useMemoFirebase(
    () => (firestore && !initialContent ? doc(firestore, 'pkcreative_siteContent', 'global') : null),
    [firestore, initialContent]
  );
  const { data: fetchedContent } = useDoc<SiteContent>(siteContentRef);

  const content = initialContent || fetchedContent;
  const socialLinks = content?.socials;

  const socials = [
    socialLinks?.instagram && { icon: Instagram, href: socialLinks.instagram, label: 'Instagram' },
    socialLinks?.twitter && { icon: Twitter, href: socialLinks.twitter, label: 'Twitter' },
    socialLinks?.linkedin && { icon: Linkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
    socialLinks?.email && { icon: Mail, href: `mailto:${socialLinks.email}`, label: 'Email' },
  ].filter(Boolean) as { icon: typeof Mail; href: string; label: string }[];

  const links = [
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    ...(content?.isTeamSectionVisible !== false ? [{ label: 'Team', href: '/team' }] : []),
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/#contact' },
  ];

  const allLinks = [...links, ...FOOTER_EXTRA_LINKS.filter((e) => !links.some((l) => l.href === e.href || l.label === e.label))];

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-secondary">

      <div className="container mx-auto grid grid-cols-2 gap-x-4 gap-y-10 px-4 py-12 md:grid-cols-4 md:gap-x-8 md:px-6 md:py-16">
        <div className="flex flex-col gap-3">
          <Logo siteName={content?.siteName} logoUrl={content?.logoUrl} />
          <p className="whitespace-pre-line text-sm text-muted-foreground">
            {plain(content?.footerDescription, COPY.footerDescription)}
          </p>
          <address className="text-sm not-italic text-muted-foreground">
            {addressLines(content).map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-2 text-sm font-semibold text-muted-foreground">Contact</h4>
          {socialLinks?.whatsapp && (
            <a href={whatsappHref(content)} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center text-sm text-foreground/80 hover:text-primary">WhatsApp</a>
          )}
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex min-h-10 items-center text-sm text-foreground/80 hover:text-primary break-all"
            >
              {s.label === 'Email' ? socialLinks?.email : s.label}
            </a>
          ))}
        </div>

        <nav aria-label="Explore" className="flex flex-col">
          <h4 className="mb-2 text-sm font-semibold text-muted-foreground">Explore</h4>
          {allLinks.map((l) => (
            <a key={l.label} href={l.href} className="flex min-h-10 items-center text-sm text-foreground/80 hover:text-primary">{l.label}</a>
          ))}
        </nav>

        <nav aria-label="Services" className="flex flex-col">
          <h4 className="mb-2 text-sm font-semibold text-muted-foreground">Services</h4>
          {SERVICE_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="flex min-h-10 items-center text-sm text-foreground/80 hover:text-primary">{l.label.replace('Website Design', 'Websites,').replace(' Management', '')}</a>
          ))}
        </nav>
      </div>

      <div className="container relative z-10 mx-auto flex flex-col items-center justify-between gap-4 border-t border-border/50 px-4 py-6 text-center text-sm text-muted-foreground sm:flex-row md:px-6">
        <p>
          {content?.footerCopyrightText ||
            `© ${new Date().getFullYear()} PK Creative. All Rights Reserved.`}
        </p>
        <button
          onClick={scrollTop}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/60 px-4 py-2 text-xs font-medium transition-colors hover:border-primary/40 hover:text-primary"
        >
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
