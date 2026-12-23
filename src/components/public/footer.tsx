import React from 'react';
import { Instagram, Linkedin, Mail, Twitter } from 'lucide-react';
import { WhatsAppIcon } from '@/components/public/icons';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import { SERVICE_LINKS } from '@/lib/seo';
import { COPY, addressLines, plain, whatsappHref } from '@/lib/copy';

const LINK = 'flex min-h-11 items-center md:min-h-8 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline';

export default function Footer({ content }: { content: SiteContent | null }) {
  const social = content?.socials;
  const whatsapp = whatsappHref(content);

  const contact = [
    whatsapp && { label: 'WhatsApp', href: whatsapp, icon: WhatsAppIcon },
    social?.email && { label: social.email, href: `mailto:${social.email}`, icon: Mail },
    social?.instagram && { label: 'Instagram', href: social.instagram, icon: Instagram },
    social?.twitter && { label: 'Twitter', href: social.twitter, icon: Twitter },
    social?.linkedin && { label: 'LinkedIn', href: social.linkedin, icon: Linkedin },
  ].filter(Boolean) as { label: string; href: string; icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }> }[];

  const explore = [
    { label: 'Work', href: '/work' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    ...(content?.isTeamSectionVisible !== false ? [{ label: 'Team', href: '/team' }] : []),
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="tone-mist text-sm">
      <div className="wrap grid grid-cols-2 gap-x-5 gap-y-10 pb-10 pt-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-x-10 md:pt-16">
        <div className="leading-relaxed text-muted-foreground">
          <p className="max-w-xs whitespace-pre-line text-foreground">{plain(content?.footerDescription, COPY.footerDescription)}</p>
          <address className="mt-4 not-italic">
            {addressLines(content).map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </div>

        <nav aria-label="Explore">
          <h2 className="mb-1 font-semibold">Explore</h2>
          {explore.map((l) => (
            <Link key={l.href} href={l.href} className={LINK}>{l.label}</Link>
          ))}
        </nav>

        <nav aria-label="Services">
          <h2 className="mb-1 font-semibold">Services</h2>
          {SERVICE_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={LINK}>
              {l.label.replace('Website Design', 'Websites,').replace(' Management', '').replace(' Services', '')}
            </Link>
          ))}
        </nav>

        <div>
          <h2 className="mb-1 font-semibold">Contact</h2>
          {contact.map(({ icon: Icon, ...l }) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`${LINK} [overflow-wrap:anywhere]`}
            >
              <Icon aria-hidden className="mr-2.5 h-4 w-4 shrink-0" />
              {l.label}
            </a>
          ))}
        </div>
      </div>

      <div className="wrap"><div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-border py-4 text-[0.8125rem] text-muted-foreground">
        <p>{content?.footerCopyrightText || `© ${new Date().getFullYear()} PK Creative. All Rights Reserved.`}</p>
        <a href="#top" className={LINK}>Back to top</a>
      </div></div>
    </footer>
  );
}
