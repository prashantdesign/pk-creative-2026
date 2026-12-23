import React from 'react';
import { Instagram, Linkedin, Mail, Twitter } from 'lucide-react';
import Logo from '@/components/logo';
import { WhatsAppIcon } from '@/components/public/icons';
import Link from 'next/link';
import type { SiteContent } from '@/types';
import { SERVICE_LINKS } from '@/lib/seo';
import { COPY, addressLines, plain, whatsappHref } from '@/lib/copy';

const LINK = 'flex min-h-9 items-center md:min-h-7 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline';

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
    <footer className="tone-mist border-t border-border text-sm">
      <div className="wrap grid gap-x-12 gap-y-6 pb-5 pt-8 md:grid-cols-[1fr_1.35fr] lg:grid-cols-[1.3fr_1fr_1.35fr] md:pb-8 md:pt-10">
        <div className="relative text-muted-foreground md:max-lg:col-span-2">
          <Link href="/" className="inline-flex min-h-9 items-center" aria-label="PK Creative home">
            <Logo className="!text-lg !font-semibold" siteName={content?.siteName} logoUrl={content?.logoUrl} />
          </Link>
          <p className="mt-1 max-w-xs leading-relaxed">{plain(content?.footerDescription, COPY.footerDescription)}</p>
          <address className="mt-1 not-italic leading-relaxed">{addressLines(content).join(', ')}</address>
          <ul className="flex gap-2 max-lg:absolute max-lg:right-0 max-lg:top-0 lg:mt-3">
            {contact.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={href.startsWith('mailto:') ? `Email ${label}` : label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon aria-hidden className="h-[1.125rem] w-[1.125rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Explore">
          <h2 className="mb-1 font-semibold md:mt-2">Explore</h2>
          <div className="grid grid-cols-3 gap-x-5 md:grid-cols-2">
            {explore.map((l) => (
              <Link key={l.href} href={l.href} className={LINK}>{l.label}</Link>
            ))}
          </div>
        </nav>

        <nav aria-label="Services">
          <h2 className="mb-1 font-semibold md:mt-2">Services</h2>
          <div className="grid grid-cols-2 gap-x-5">
            {SERVICE_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={LINK}>
                {l.label.replace('Website Design', 'Websites,').replace(' Management', '').replace(' Services', '')}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <div className="wrap">
        <div className="flex min-h-12 items-center justify-between gap-x-6 border-t border-border text-[0.8125rem] text-muted-foreground">
          <p>{content?.footerCopyrightText || `© ${new Date().getFullYear()} PK Creative. All Rights Reserved.`}</p>
          {/* On phones the WhatsApp button sits in this corner */}
          <a href="#top" className={`${LINK} max-md:hidden`}>Back to top</a>
        </div>
      </div>
    </footer>
  );
}
