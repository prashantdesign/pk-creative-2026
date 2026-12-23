'use client';

import React, { useState } from 'react';
import { WhatsAppIcon } from '@/components/public/icons';

/** Sent to the contact form, which fills itself in. */
export const BRIEF_EVENT = 'pk:brief';
export interface BriefDetail {
  message: string;
  service: string;
}

const FROM = 'From ₹10,000';
const TALK = 'Quoted after we talk';
const DAYS = 'Usually live in 7 to 10 business days';
const WEEKS = 'Usually takes 3 to 6 weeks';

/** Prices and timings are the ones already stated in the FAQs and service pages. */
const KINDS = [
  { id: 'business', label: 'Business website', phrase: 'a business website', price: FROM, time: DAYS, service: 'Websites' },
  { id: 'landing', label: 'Landing page', phrase: 'a landing page', price: FROM, time: DAYS, service: 'Websites' },
  { id: 'shop', label: 'Online shop', phrase: 'an online shop', price: TALK, time: WEEKS, service: 'Websites' },
  { id: 'app', label: 'Web app', phrase: 'a web app', price: TALK, time: WEEKS, service: 'Websites' },
  { id: 'brand', label: 'Logo and branding', phrase: 'a logo and branding', price: FROM, time: 'Timing depends on how much you need', service: 'Branding' },
  { id: 'social', label: 'Social media', phrase: 'help with social media', price: 'From ₹10,000 a month', time: 'Post design, calendar and publishing', service: 'Social media' },
] as const;

const WEB_NEEDS = ['Booking or enquiry form', 'WhatsApp button', 'Photo gallery', 'Online payment', 'Blog', 'More than one language'];
const NEEDS: Record<string, string[]> = {
  business: WEB_NEEDS,
  landing: WEB_NEEDS.slice(0, 4),
  shop: ['Online payment', 'WhatsApp orders', 'Stock and order list', 'Discount codes', 'Blog'],
  app: ['Customer login', 'Online payment', 'Dashboard', 'Email alerts'],
  brand: ['Logo', 'Colours and type', 'Packaging', 'Business cards', 'Brand guide'],
  social: ['Post design', 'Content calendar', 'Publishing', 'Reels editing'],
};

const WHEN = ['As soon as possible', 'In the next month or two', 'Just looking for now'] as const;

const list = (parts: string[]) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`);
const lower = (s: string) => (s.startsWith('WhatsApp') ? s : s.charAt(0).toLowerCase() + s.slice(1));

export default function BriefBuilder({ whatsappNumber }: { whatsappNumber?: string }) {
  const [kindId, setKindId] = useState<string>('business');
  const [needs, setNeeds] = useState<string[]>([]);
  const [when, setWhen] = useState<string>(WHEN[1]);

  const kind = KINDS.find((k) => k.id === kindId)!;
  const message = [
    `Hi Prashant, I need ${kind.phrase}.`,
    needs.length ? `It should include: ${list(needs.map(lower))}.` : '',
    `When: ${lower(when)}.`,
  ]
    .filter(Boolean)
    .join(' ');

  const fillForm = () => {
    window.dispatchEvent(new CustomEvent<BriefDetail>(BRIEF_EVENT, { detail: { message, service: kind.service } }));
  };

  return (
    <div className="tone-paper grid overflow-hidden rounded-[1.75rem] lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-10 p-6 sm:p-8 lg:p-12">
        <fieldset>
          <legend className="mb-4 text-xl font-semibold tracking-[-0.015em]">What do you need?</legend>
          <div className="flex flex-wrap gap-2">
            {KINDS.map((k) => (
              <label key={k.id} className="chip cursor-pointer">
                <input
                  type="radio"
                  name="brief-kind"
                  value={k.id}
                  checked={kindId === k.id}
                  onChange={() => {
                    setKindId(k.id);
                    setNeeds((n) => n.filter((x) => NEEDS[k.id].includes(x)));
                  }}
                  className="sr-only"
                />
                {k.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 text-xl font-semibold tracking-[-0.015em]">What should it include?</legend>
          <div className="flex flex-wrap gap-2">
            {NEEDS[kindId].map((n) => (
              <label key={n} className="chip cursor-pointer">
                <input
                  type="checkbox"
                  checked={needs.includes(n)}
                  onChange={() => setNeeds((all) => (all.includes(n) ? all.filter((x) => x !== n) : [...all, n]))}
                  className="sr-only"
                />
                {n}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 text-xl font-semibold tracking-[-0.015em]">When do you want it?</legend>
          <div className="flex flex-wrap gap-2">
            {WHEN.map((w) => (
              <label key={w} className="chip cursor-pointer">
                <input type="radio" name="brief-when" value={w} checked={when === w} onChange={() => setWhen(w)} className="sr-only" />
                {w}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="tone-ink flex flex-col p-6 sm:p-8 lg:p-12">
        <div aria-live="polite">
          <p key={kind.price} className="display settle text-[clamp(2rem,3.4vw,3rem)]">{kind.price}</p>
          <p className="mt-2 text-muted-foreground">{kind.time}</p>
        </div>
        <p className="mb-6 mt-8 rounded-[1.25rem] rounded-bl-md bg-secondary px-5 py-4 leading-relaxed">{message}</p>
        <div className="mt-auto flex flex-col gap-3">
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <WhatsAppIcon /> Send this on WhatsApp
            </a>
          )}
          <a href="#contact" onClick={fillForm} className={`btn ${whatsappNumber ? 'btn-line' : 'btn-solid'}`}>
            Put this in the contact form
          </a>
        </div>
      </div>
    </div>
  );
}
