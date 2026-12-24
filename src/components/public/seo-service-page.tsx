import React from 'react';
import Words from '@/components/public/words';
import Link from 'next/link';
import type { SiteContent, WebsiteProject } from '@/types';
import { getPublicCollection, getWorkItems } from '@/lib/server-utils';
import { toSiteItems } from '@/lib/sites';
import SiteShell from '@/components/public/site-shell';
import ServiceVisual from '@/components/public/service-visual';
import Steps from '@/components/public/steps';
import FAQSection from '@/components/public/faq-section';
import CtaBand from '@/components/public/cta-band';
import LitText from '@/components/public/lit-text';
import JsonLd from '@/components/json-ld';
import SectionHeader from '@/components/public/section-header';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd, SERVICE_LINKS } from '@/lib/seo';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactElement<{ className?: string }>;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface FAQ {
  question: string;
  answer: string;
}

interface SeoServicePageProps {
  siteContent: SiteContent | null;
  keywordTitle: string;
  keywordSubtitle: string;
  introductionText: string;
  features: Feature[];
  processSteps: ProcessStep[];
  faqs: FAQ[];
  /** Canonical path of this page, e.g. /services/seo (feeds JSON-LD + related links) */
  path: string;
  /** Meta description, reused for the Service schema */
  description: string;
  /** Geographic area served (for local landing pages) */
  area?: string;
}

export default async function SeoServicePage({
  siteContent,
  keywordTitle,
  keywordSubtitle,
  introductionText,
  features,
  processSteps,
  faqs,
  path,
  description,
  area,
}: SeoServicePageProps) {
  const [websites, items] = await Promise.all([
    getPublicCollection<WebsiteProject>('pkcreative_websiteProjects'),
    getWorkItems(),
  ]);

  return (
    <SiteShell content={siteContent}>
      <JsonLd
        data={[
          webPageJsonLd({ name: keywordTitle, description, path }),
          serviceJsonLd({ name: keywordTitle, description, path, area }),
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: keywordTitle, path },
          ]),
        ]}
      />

      <section className="overflow-clip">
        <div className="wrap pb-10 pt-6 text-center md:pb-14 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center justify-center gap-2 text-muted-foreground">
            <Link href="/services" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Services</Link>
            <span aria-hidden>/</span>
            <span className="text-foreground" aria-current="page">{keywordTitle}</span>
          </nav>
          <h1 className="display display-xl settle-words mx-auto max-w-5xl"><Words text={keywordTitle} /></h1>
          <p className="settle mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-[1.3125rem]" style={{ '--i': 1 } as React.CSSProperties}>{keywordSubtitle}</p>
          <div className="settle mt-8 flex flex-wrap justify-center gap-3" style={{ '--i': 2 } as React.CSSProperties}>
            <Link href="/contact" className="btn btn-solid">Get a free quote</Link>
            <Link href="/work" className="btn btn-line">See the work</Link>
          </div>
          <ServiceVisual path={path} sites={toSiteItems(websites)} items={items} />
        </div>
      </section>

      <section className="tone-ink band">
        <div className="wrap max-w-[64rem]">
          <LitText text={introductionText} className="text-[clamp(1.5rem,3vw,2.375rem)] font-semibold leading-[1.28] tracking-[-0.02em]" />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader title="What you get" center />
          <dl className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.title} className="tile spot group reveal p-7 md:p-8" style={{ '--i': i % 3 } as React.CSSProperties}>
                <dt className="display text-[1.375rem]">
                  <span aria-hidden className="mb-5 block text-primary">{React.cloneElement(f.icon, { className: 'draw h-8 w-8' })}</span>
                  {f.title}
                </dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{f.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="tone-mist band">
        <div className="wrap">
          <SectionHeader title="How it goes" center />
          <Steps steps={processSteps} />
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <CtaBand title="Tell me about your business">
        <Link href="/contact" className="btn btn-solid">Get a free quote</Link>
      </CtaBand>

      <section className="wrap py-12 text-center md:py-16">
        <h2 className="display display-md mb-6">Other services</h2>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {SERVICE_LINKS.filter((l) => l.href !== path).map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="chip">{l.label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
