'use client';

import React, { useEffect, useRef, useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitContactForm, type FormState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { SiteContent } from '@/types';
import { COPY, SERVICES, addressLines, formatPhone, plain, whatsappHref } from '@/lib/copy';

const initialState: FormState = {
  message: '',
  error: false,
};

const FIELD = 'h-12 rounded-lg bg-background text-base';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="h-12 w-full rounded-lg text-base font-medium sm:w-auto sm:px-10">
      {pending ? 'Sending…' : 'Send message'}
    </Button>
  );
}

export default function ContactSection({ content, hideHeader = false }: { content?: SiteContent | null; hideHeader?: boolean }) {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [errorCount, setErrorCount] = useState(0);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const availableServices = SERVICES.map((s) => s.title);

  const handleServiceToggle = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  useEffect(() => {
    if (state.message) {
      if (state.error) {
        setErrorCount(prev => prev + 1);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message,
        });
      } else {
        toast({
          title: 'Success!',
          description: state.message,
        });
        formRef.current?.reset();
        setSelectedServices([]);
      }
    }
  }, [state, toast]);

  const whatsapp = whatsappHref(content);
  const email = content?.socials?.email || 'info@pkcreative.in';

  return (
    <section id="contact" className="scroll-mt-20 bg-secondary py-16 md:py-24">
      <div className="container mx-auto grid gap-10 px-4 md:grid-cols-[2fr_3fr] md:gap-16 md:px-6">
        <div>
          {!hideHeader && (
            <>
              <h2 className="font-headline text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {plain(content?.contactSectionTitle, COPY.contactTitle)}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{plain(content?.contactSectionDescription, COPY.contactDescription)}</p>
            </>
          )}
          <dl className={hideHeader ? 'space-y-5' : 'mt-8 space-y-5'}>
            {whatsapp && (
              <div>
                <dt className="text-sm text-muted-foreground">WhatsApp</dt>
                <dd>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-xl font-medium text-foreground underline underline-offset-4 hover:text-primary">
                    {content?.socials?.whatsapp?.startsWith('http') ? 'Start a chat' : formatPhone(content?.socials?.whatsapp || '')}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd>
                <a href={`mailto:${email}`} className="text-xl font-medium text-foreground underline underline-offset-4 hover:text-primary">{email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Address</dt>
              <dd className="text-xl font-medium text-foreground">
                {addressLines(content).map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <form key={errorCount} ref={formRef} action={formAction} className={`space-y-5 ${state.error ? 'animate-shake' : ''}`}>
          {/* Honeypot: hidden from people, filled in by spam bots */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor="hp_field">Leave this field empty</label>
            <input id="hp_field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="services" value={JSON.stringify(selectedServices)} />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" autoComplete="name" maxLength={100} required className={FIELD} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone (optional)</Label>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className={FIELD} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" maxLength={200} required className={FIELD} />
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">What do you need?</legend>
            <div className="flex flex-wrap gap-2">
              {availableServices.map((service) => (
                <button
                  key={service}
                  type="button"
                  aria-pressed={selectedServices.includes(service)}
                  onClick={() => handleServiceToggle(service)}
                  className={`min-h-10 rounded-lg border px-4 text-sm ${
                    selectedServices.includes(service)
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-input bg-background text-foreground hover:border-foreground'
                  }`}
                >
                  {service}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" maxLength={5000} required className="min-h-[140px] rounded-lg bg-background text-base" />
          </div>

          <SubmitButton />
        </form>
      </div>
    </section>
  );
}
