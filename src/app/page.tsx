import { getInitialSiteContent, getPublicCollection, getWorkItems } from '@/lib/server-utils';
import { COPY, plain } from '@/lib/copy';
import { toSiteItems } from '@/lib/sites';
import type { TeamMember, WebsiteProject } from '@/types';
import { faqJsonLd, HOME_FAQS, webPageJsonLd } from '@/lib/seo';
import JsonLd from '@/components/json-ld';
import SiteShell from '@/components/public/site-shell';
import HeroSection from '@/components/public/hero-section';
import WebsiteShowcaseSection from '@/components/public/website-showcase-section';
import DesignWorkSection from '@/components/public/design-work-section';
import ServicesSection from '@/components/public/services-section';
import PricingSection from '@/components/public/pricing-section';
import AboutSection from '@/components/public/about-section';
import TestimonialsSection from '@/components/public/testimonials-section';
import FAQSection from '@/components/public/faq-section';
import ContactSection from '@/components/public/contact-section';

// Statically regenerated every 5 minutes: fast for visitors, always crawlable, still CMS-fresh
export const revalidate = 300;

export default async function Home() {
  const [content, websites, items, team] = await Promise.all([
    getInitialSiteContent(),
    getPublicCollection<WebsiteProject>('pkcreative_websiteProjects'),
    getWorkItems(),
    getPublicCollection<TeamMember>('pkcreative_teamMembers'),
  ]);
  const sites = toSiteItems(websites);

  return (
    <SiteShell content={content} tone="violet">
      <JsonLd
        data={[
          webPageJsonLd({
            name: plain(content?.seoSettings?.metaTitle, COPY.metaTitle),
            description: plain(content?.seoSettings?.metaDescription, COPY.metaDescription),
            path: '/',
          }),
          faqJsonLd(HOME_FAQS),
        ]}
      />
      <HeroSection content={content} sites={sites} items={items} />
      {content?.isWebsiteShowcaseVisible !== false && <WebsiteShowcaseSection content={content} sites={sites} />}
      {content?.isPortfolioSectionVisible !== false && <DesignWorkSection items={items} />}
      {content?.isServicesSectionVisible !== false && <ServicesSection content={content} />}
      <AboutSection content={content} founder={team[0]} />
      <PricingSection content={content} />
      {content?.isTestimonialsSectionVisible !== false && <TestimonialsSection content={content} />}
      <FAQSection faqs={HOME_FAQS} />
      <ContactSection content={content} />
    </SiteShell>
  );
}
