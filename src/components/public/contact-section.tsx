'use client';

import React, { useActionState, useEffect, useRef, useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/public/icons';
import { submitContactForm, type FormState } from '@/lib/actions';
import type { SiteContent } from '@/types';
import { COPY, SERVICES, addressLines, formatPhone, plain, whatsappHref } from '@/lib/copy';
import { BRIEF_EVENT, type BriefDetail } from '@/components/public/brief-builder';

const initialState: FormState = { message: '', error: false };
const EMPTY = { name: '', phone: '', email: '', message: '' };
const ICON = 'h-5 w-5 text-primary';
const LINK = 'text-xl font-medium text-primary underline-offset-4 hover:underline [overflow-wrap:anywhere]';

export default function ContactSection({ content, asPage = false }: { content?: SiteContent | null; asPage?: boolean }) {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);
  // Held in state so nothing typed is lost if sending fails
  const [values, setValues] = useState(EMPTY);
  const [services, setServices] = useState<string[]>([]);
  const [handled, setHandled] = useState(state);
  const status = useRef<HTMLDivElement>(null);

  if (state !== handled) {
    setHandled(state);
    if (state.message && !state.error) {
      setValues(EMPTY);
      setServices([]);
    }
  }

  useEffect(() => {
    if (state.message) status.current?.focus();
  }, [state]);

  // "Put this in the contact form" in the pricing section
  useEffect(() => {
    const onBrief = (e: Event) => {
      const { message, service } = (e as CustomEvent<BriefDetail>).detail;
      setValues((v) => ({ ...v, message }));
      setServices((s) => (s.includes(service) ? s : [...s, service]));
    };
    window.addEventListener(BRIEF_EVENT, onBrief);
    return () => window.removeEventListener(BRIEF_EVENT, onBrief);
  }, []);

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));
  const toggle = (service: string) =>
    setServices((all) => (all.includes(service) ? all.filter((s) => s !== service) : [...all, service]));

  const whatsapp = whatsappHref(content);
  const email = content?.socials?.email || 'info@pkcreative.in';
  const Heading = asPage ? 'h1' : 'h2';

  return (
    <section id="contact" className={`tone-mist ${asPage ? 'pb-20 pt-16 md:pb-32 md:pt-24' : 'band'}`}>
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Heading className="display display-xl">{plain(content?.contactSectionTitle, COPY.contactTitle)}</Heading>
          <p className="mt-5 max-w-md text-xl leading-relaxed text-muted-foreground">
            {plain(content?.contactSectionDescription, COPY.contactDescription)}
          </p>
          <dl className="mt-10 space-y-6">
            {whatsapp && (
              <div>
                <dt className="mb-1 flex items-center gap-2 text-muted-foreground"><WhatsAppIcon className={ICON} /> WhatsApp</dt>
                <dd>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {content?.socials?.whatsapp?.startsWith('http') ? 'Start a chat' : formatPhone(content?.socials?.whatsapp || '')}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="mb-1 flex items-center gap-2 text-muted-foreground"><Mail aria-hidden className={ICON} /> Email</dt>
              <dd><a href={`mailto:${email}`} className={LINK}>{email}</a></dd>
            </div>
            <div>
              <dt className="mb-1 flex items-center gap-2 text-muted-foreground"><MapPin aria-hidden className={ICON} /> Address</dt>
              <dd className="text-xl font-medium">
                {addressLines(content).map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <form action={formAction} className="tone-paper reveal relative flex flex-col gap-6 self-start rounded-[1.75rem] p-6 sm:p-8 lg:p-10">
          {state.message && (
            <div
              ref={status}
              tabIndex={-1}
              role={state.error ? 'alert' : 'status'}
              className={`rounded-xl p-4 font-medium outline-none ${state.error ? 'animate-shake bg-red-100 text-red-900' : 'bg-secondary'}`}
            >
              {state.message}
              {state.error && whatsapp && (
                <>
                  {' '}
                  You can also <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold underline">message me on WhatsApp</a>.
                </>
              )}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[0.9375rem] font-medium">Name</label>
              <input id="name" name="name" autoComplete="name" maxLength={100} required value={values.name} onChange={set('name')} className="field" />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-[0.9375rem] font-medium">Phone <span className="font-normal text-muted-foreground">(optional)</span></label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={set('phone')} className="field" />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[0.9375rem] font-medium">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required value={values.email} onChange={set('email')} className="field" />
          </div>

          <fieldset>
            <legend className="mb-2 text-[0.9375rem] font-medium">What do you need?</legend>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map(({ title }) => (
                <button key={title} type="button" aria-pressed={services.includes(title)} onClick={() => toggle(title)} className="chip">
                  {title}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-[0.9375rem] font-medium">Message</label>
            <textarea
              id="message"
              name="message"
              maxLength={5000}
              required
              rows={5}
              value={values.message}
              onChange={set('message')}
              className="field resize-y py-3 leading-relaxed"
            />
          </div>

          <button type="submit" disabled={pending} className="btn btn-solid w-full">
            {pending ? 'Sending…' : 'Send message'}
          </button>

          {/* Honeypot: hidden from people, filled in by spam bots */}
          <div aria-hidden="true" className="absolute -left-[9999px] !m-0">
            <label htmlFor="hp_field">Leave this field empty</label>
            <input id="hp_field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="services" value={JSON.stringify(services)} />
        </form>
      </div>
    </section>
  );
}
