import React from 'react';
import Words from '@/components/public/words';
import { Layout, MessageSquareText, Search, Smartphone, SquarePen } from 'lucide-react';
import type { SiteContent } from '@/types';
import BriefBuilder from '@/components/public/brief-builder';

const INCLUDED = [
  { icon: Layout, text: 'A layout designed for your business' },
  { icon: Smartphone, text: 'Works properly on phones' },
  { icon: MessageSquareText, text: 'Contact form' },
  { icon: SquarePen, text: 'Admin panel to change text, images and links' },
  { icon: Search, text: 'Basic SEO setup' },
];

export default function PricingSection({ content }: { content: SiteContent | null }) {
  // A saved chat link (wa.me/...) has no number to attach a message to
  const saved = content?.socials?.whatsapp || '';
  const number = saved.startsWith('http') ? '' : saved.replace(/[^0-9]/g, '');

  return (
    <section id="pricing" className="tone-mist band">
      <div className="wrap">
        <div className="reveal by-word grow text-center">
          <h2 className="display text-[clamp(2.75rem,8.4vw,7rem)] !tracking-[-0.045em]"><Words text="Websites from ₹10,000" /></h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            That covers a landing page or business website, usually live in 7 to 10 business days. Online shops and web apps are
            quoted after we talk, and usually take 3 to 6 weeks.
          </p>
        </div>
        <h3 className="sr-only">Every website includes</h3>
        <ul className="mb-20 mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:mb-28 md:grid-cols-5">
          {INCLUDED.map(({ icon: Icon, text }, i) => (
            <li key={text} className={`reveal text-center ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <Icon aria-hidden strokeWidth={1.4} className="draw mx-auto h-9 w-9 text-primary" />
              <p className="mx-auto mt-4 max-w-[11rem] text-balance font-medium leading-snug">{text}</p>
            </li>
          ))}
        </ul>
        <h3 className="display display-lg reveal by-word mb-8 text-center md:mb-12"><Words text="Tell me what you have in mind" /></h3>
        <div className="reveal"><BriefBuilder whatsappNumber={number} /></div>
      </div>
    </section>
  );
}
