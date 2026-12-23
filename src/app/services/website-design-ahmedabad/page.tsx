import React from 'react';
import type { Metadata } from 'next';
import { getInitialSiteContent } from '@/lib/server-utils';
import { buildMetadata } from '@/lib/seo';
import SeoServicePage from '@/components/public/seo-service-page';
import { Layout, Shield, Search, Cpu, Globe, Rocket } from 'lucide-react';

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: 'Website Design Ahmedabad | Custom Web Development Agency',
  description: 'PK Creative offers premium website design in Ahmedabad starting at ₹10,000. Custom landing pages, listing portals, and booking systems with simple admin panels.',
  path: '/services/website-design-ahmedabad',
  keywords: ['website design Ahmedabad', 'web development company Ahmedabad', 'website developer Ahmedabad', 'website design cost Ahmedabad', 'custom website Ahmedabad'],
});

export default async function WebsiteDesignAhmedabadPage() {
  const siteContent = await getInitialSiteContent();

  const features = [
    {
      title: 'Mobile-Responsive UX',
      description: 'Layouts that work properly on phones, tablets and computers.',
      icon: <Layout className="h-6 w-6" />,
    },
    {
      title: 'Integrated Admin Panel',
      description: 'Add, update, or edit listings, rooms, or catalog items instantly without coding.',
      icon: <Shield className="h-6 w-6" />,
    },
    {
      title: 'Local SEO Engineering',
      description: 'Page titles, structured data and local details so Google knows you serve Ahmedabad.',
      icon: <Search className="h-6 w-6" />,
    },
    {
      title: 'Next.js App Router Speed',
      description: 'Built to open quickly, including on mobile data.',
      icon: <Cpu className="h-6 w-6" />,
    },
    {
      title: 'Custom Google Maps Integration',
      description: 'Make it easy for local clients in Ahmedabad to discover your physical address.',
      icon: <Globe className="h-6 w-6" />,
    },
    {
      title: '1-Click Leads to Email',
      description: 'Receive customer inquiries directly in your inbox the second they submit a form.',
      icon: <Rocket className="h-6 w-6" />,
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Local Market Discovery',
      description: 'We research your local competitors in Ahmedabad to identify keyword gaps and layout trends that drive conversions.',
    },
    {
      step: '02',
      title: 'Wireframes & Brand Alignment',
      description: 'We draft interactive wireframes using your preferred brand colors and typography.',
    },
    {
      step: '03',
      title: 'Full Stack Development',
      description: 'We build your application using clean Next.js architecture, Tailwind CSS, and secure database connections.',
    },
    {
      step: '04',
      title: 'Local SEO & Launch',
      description: 'We deploy to Vercel/App Hosting, verify local sitemap tags, and submit your new URLs directly to Google Search Console.',
    },
  ];

  const faqs = [
    {
      question: 'What is the cost of website design in Ahmedabad?',
      answer: 'Our professional web design packages start at a flat rate of ₹10,000. This includes custom branding layout, responsive layouts, a secure admin panel, contact leads integration, and basic local SEO setup.',
    },
    {
      question: 'Do you create real estate or catalog sites for local Ahmedabad businesses?',
      answer: 'Yes! We specialize in custom listings sites for real estate agencies, restaurant digital menus, homestay catalogs, and product directories. All sites include an easy admin panel to manage files.',
    },
    {
      question: 'How long does it take to launch a website?',
      answer: 'A standard local business website or custom landing page is usually live in 7 to 10 business days.',
    },
    {
      question: 'Can I edit the website contents myself?',
      answer: 'Absolutely. We set up a protected admin panel dashboard so you can upload images, write descriptions, and update prices in real-time without needing any developer.',
    },
  ];

  return (
    <SeoServicePage
      siteContent={siteContent}
      path="/services/website-design-ahmedabad"
      description="PK Creative offers premium website design in Ahmedabad starting at ₹10,000. Custom landing pages, listing portals, and booking systems with simple admin panels."
      area="Ahmedabad"
      keywordTitle="Website Design Ahmedabad"
      keywordSubtitle="Capture local leads and bypass high portal commissions with custom, fast-loading business websites starting at ₹10,000."
      introductionText={`PK Creative is a small studio in Ahmedabad. We build landing pages, business websites and web apps that make it easy for a visitor to contact you.

From real estate brokers in Prahlad Nagar and SG Highway to local boutiques in C.G. Road and cafes in Vastrapur, each site is designed for the business it belongs to, with the technical basics for local search set up.`}
      features={features}
      processSteps={processSteps}
      faqs={faqs}
    />
  );
}
