import React from 'react';
import type { SiteContent } from '@/types';
import BriefBuilder from '@/components/public/brief-builder';

const INCLUDED = [
  'A layout designed for your business',
  'Works properly on phones',
  'Contact form',
  'Admin panel to change text, images and links',
  'Basic SEO setup',
];

export default function PricingSection({ content }: { content: SiteContent | null }) {
  // A saved chat link (wa.me/...) has no number to attach a message to
  const saved = content?.socials?.whatsapp || '';
  const number = saved.startsWith('http') ? '' : saved.replace(/[^0-9]/g, '');

  return (
    <section id="pricing" className="tone-orange band">
      <div className="wrap">
        <div className="mb-12 grid gap-x-12 gap-y-8 md:mb-16 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <h2 className="display text-[clamp(2.75rem,8vw,7rem)]">Websites from ₹10,000</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              That covers a landing page or business website, usually live in 7 to 10 business days. Online shops and web apps are
              quoted after we talk, and usually take 3 to 6 weeks.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-bold">Every website includes</h3>
            <ul className="border-t-2 border-foreground">
              {INCLUDED.map((item) => (
                <li key={item} className="border-b border-border py-2.5 text-lg font-medium">{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <h3 className="display display-md mb-5">Tell me what you have in mind</h3>
        <BriefBuilder whatsappNumber={number} />
      </div>
    </section>
  );
}
