import React from 'react';
import type { SiteContent } from '@/types';
import Header from '@/components/public/header';
import Footer from '@/components/public/footer';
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

export default function SeoServicePage({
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
  if (siteContent?.isMaintenanceModeEnabled) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center text-center p-4">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Under Maintenance</h1>
        <p className="text-muted-foreground">This site is being updated. Please check back soon.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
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
      <Header content={siteContent} />

      <main id="main-content" className="flex-grow">
        <section className="pb-12 pt-8 sm:pb-16 sm:pt-12">
          <div className="container mx-auto px-4 md:px-6">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <a href="/" className="hover:text-primary">Home</a>
              <span aria-hidden>/</span>
              <a href="/services" className="hover:text-primary">Services</a>
              <span aria-hidden>/</span>
              <span className="text-foreground" aria-current="page">{keywordTitle}</span>
            </nav>
            <h1 className="max-w-4xl font-headline text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">{keywordTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{keywordSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/#contact" className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-medium text-primary-foreground hover:brightness-110">
                Get a free quote
              </a>
              <a href="/work" className="inline-flex min-h-12 items-center rounded-lg border border-foreground/25 px-6 font-medium hover:border-foreground">
                See our work
              </a>
            </div>
            <p className="mt-10 max-w-2xl whitespace-pre-line border-t border-border pt-8 leading-relaxed text-foreground">{introductionText}</p>
          </div>
        </section>

        <section className="bg-secondary py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader title="What you get" />
            <dl className="grid gap-x-12 md:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="border-t border-foreground/15 py-5">
                  <dt className="font-headline text-lg font-semibold text-foreground">{f.title}</dt>
                  <dd className="mt-1 text-muted-foreground">{f.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader title="How it goes" />
            <ol className="max-w-3xl">
              {processSteps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-t border-border py-5">
                  <span className="font-headline text-lg font-semibold text-muted-foreground">{i + 1}</span>
                  <div>
                    <h3 className="font-headline text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-muted-foreground">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader title="Questions people ask" />
            <div className="max-w-3xl border-t border-border">
              {faqs.map((faq) => (
                <details key={faq.question} className="group border-b border-border">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium hover:text-primary [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden className="text-2xl leading-none text-muted-foreground group-open:rotate-45">+</span>
                  </summary>
                  <p className="whitespace-pre-line pb-5 leading-relaxed text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary py-12">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="mb-4 font-headline text-xl font-semibold">Other services</h2>
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-3">
              {SERVICE_LINKS.filter((l) => l.href !== path).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="flex min-h-11 items-center text-sm underline-offset-4 hover:text-primary hover:underline">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer content={siteContent} />
    </div>
  );
}
