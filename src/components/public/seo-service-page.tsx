import React from 'react';
import Link from 'next/link';
import type { SiteContent, WebsiteProject } from '@/types';
import { getPublicCollection, getWorkItems } from '@/lib/server-utils';
import { toSiteItems } from '@/lib/sites';
import SiteShell from '@/components/public/site-shell';
import ServiceVisual from '@/components/public/service-visual';
import Steps from '@/components/public/steps';
import FAQSection from '@/components/public/faq-section';
import JsonLd from '@/components/json-ld';
import SectionHeader from '@/components/public/section-header';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd, SERVICE_LINKS } from '@/lib/seo';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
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
    <SiteShell content={siteContent} tone="lilac">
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

      <section className="tone-lilac overflow-clip">
        <div className="wrap grid items-center gap-x-10 gap-y-10 pb-14 pt-6 md:pb-20 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-muted-foreground">
              <Link href="/services" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Services</Link>
              <span aria-hidden>/</span>
              <span className="text-foreground" aria-current="page">{keywordTitle}</span>
            </nav>
            <h1 className="display display-xl text-balance">{keywordTitle}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">{keywordSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-solid">Get a free quote</Link>
              <Link href="/work" className="btn btn-line">See the work</Link>
            </div>
          </div>
          <ServiceVisual path={path} sites={toSiteItems(websites)} items={items} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="max-w-4xl whitespace-pre-line text-xl leading-relaxed md:text-2xl md:leading-relaxed">{introductionText}</p>
        </div>
      </section>

      <section className="tone-ink band">
        <div className="wrap">
          <SectionHeader title="What you get" />
          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title}>
                <dt className="font-headline text-xl font-extrabold tracking-tight">
                  <span aria-hidden className="mb-4 block text-primary [&_svg]:h-8 [&_svg]:w-8">{f.icon}</span>
                  {f.title}
                </dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{f.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader title="How it goes" />
          <Steps steps={processSteps} />
        </div>
      </section>

      <section className="tone-orange py-14 md:py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="display display-lg max-w-2xl">Tell me about your business</h2>
          <Link href="/contact" className="btn btn-solid">Get a free quote</Link>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <section className="tone-lilac py-14 md:py-20">
        <div className="wrap">
          <h2 className="display display-md mb-6">Other services</h2>
          <ul className="flex flex-wrap gap-3">
            {SERVICE_LINKS.filter((l) => l.href !== path).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="chip">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
