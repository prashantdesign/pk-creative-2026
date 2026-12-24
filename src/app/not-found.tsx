import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getInitialSiteContent } from '@/lib/server-utils';
import SiteShell from '@/components/public/site-shell';

export const metadata: Metadata = { title: 'Page not found | PK Creative',
  description: 'This page does not exist or has moved.',
  alternates: { canonical: null },
  robots: { index: false, follow: true } };

export default async function NotFound() {
  const content = await getInitialSiteContent();
  return (
    <SiteShell content={content}>
      <section className="wrap py-16 text-center md:py-24">
        <h1 className="display display-xl settle">This page doesn&apos;t exist</h1>
        <p className="settle mx-auto mt-5 max-w-md text-xl leading-relaxed text-muted-foreground" style={{ '--i': 1 } as React.CSSProperties}>
          It may have moved, or the link may be wrong. The notebook has a point, though.
        </p>
        <div className="settle mt-8 flex flex-wrap justify-center gap-3" style={{ '--i': 2 } as React.CSSProperties}>
          <Link href="/" className="btn btn-solid">Go to the home page</Link>
          <Link href="/work" className="btn btn-line">See the work</Link>
        </div>
        <Image
          src="/desk/notebook-orange.webp"
          alt="Orange notebook with the words The best is yet to come"
          width={620}
          height={865}
          priority
          sizes="18rem"
          className="cutout settle mx-auto mt-14 h-auto w-[60%] max-w-[18rem]"
          style={{ '--i': 3 } as React.CSSProperties}
        />
      </section>
    </SiteShell>
  );
}
