import React from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/public/section-header';

const INCLUDED = [
  'A layout designed for your business',
  'Works properly on phones',
  'Contact form',
  'Admin panel to change text, images and links',
  'Basic SEO setup',
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader title="Price" />
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-headline text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">From ₹10,000</p>
            <p className="mt-4 max-w-md text-muted-foreground">
              For a landing page or business website, usually live in 7 to 10 business days. Online shops and web apps are quoted
              after we talk, and usually take 3 to 6 weeks.
            </p>
            <Link href="#contact" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-medium text-primary-foreground hover:brightness-110">
              Get a free quote
            </Link>
          </div>
          <ul className="border-t border-border">
            {INCLUDED.map((item) => (
              <li key={item} className="border-b border-border py-3 text-foreground">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
