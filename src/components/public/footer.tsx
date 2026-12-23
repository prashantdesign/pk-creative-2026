import React from 'react';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import { SERVICE_LINKS } from '@/lib/seo';
import { COPY, addressLines, plain, whatsappHref } from '@/lib/copy';

const LINK = 'flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline';

export default function Footer({ content }: { content: SiteContent | null }) {
  const social = content?.socials;
  const whatsapp = whatsappHref(content);

  const contact = [
    whatsapp && { label: 'WhatsApp', href: whatsapp },
    social?.email && { label: social.email, href: `mailto:${social.email}` },
    social?.instagram && { label: 'Instagram', href: social.instagram },
    social?.twitter && { label: 'Twitter', href: social.twitter },
    social?.linkedin && { label: 'LinkedIn', href: social.linkedin },
  ].filter(Boolean) as { label: string; href: string }[];

  const explore = [
    { label: 'Work', href: '/work' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    ...(content?.isTeamSectionVisible !== false ? [{ label: 'Team', href: '/team' }] : []),
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="tone-ink overflow-hidden">
      <div className="wrap grid grid-cols-2 gap-x-5 gap-y-10 pb-10 pt-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-x-10 md:pt-20">
        <div className="text-[0.9375rem] leading-relaxed text-muted-foreground">
          <p className="max-w-xs whitespace-pre-line text-foreground">{plain(content?.footerDescription, COPY.footerDescription)}</p>
          <address className="mt-4 not-italic">
            {addressLines(content).map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </div>

        <nav aria-label="Explore">
          <h2 className="mb-1 font-bold">Explore</h2>
          {explore.map((l) => (
            <Link key={l.href} href={l.href} className={LINK}>{l.label}</Link>
          ))}
        </nav>

        <nav aria-label="Services">
          <h2 className="mb-1 font-bold">Services</h2>
          {SERVICE_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={LINK}>
              {l.label.replace('Website Design', 'Websites,').replace(' Management', '').replace(' Services', '')}
            </Link>
          ))}
        </nav>

        <div>
          <h2 className="mb-1 font-bold">Contact</h2>
          {contact.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`${LINK} [overflow-wrap:anywhere]`}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 border-t border-border py-4 text-sm text-muted-foreground">
        <p>{content?.footerCopyrightText || `© ${new Date().getFullYear()} PK Creative. All Rights Reserved.`}</p>
        <a href="#top" className={LINK}>Back to top</a>
      </div>

      {/* Oversized wordmark, cropped by the bottom of the page */}
      <p aria-hidden className="display pointer-events-none -mb-[0.24em] select-none whitespace-nowrap text-center text-[17.2vw] leading-none">
        PK<span className="text-primary">.</span>Creative
      </p>
    </footer>
  );
}
