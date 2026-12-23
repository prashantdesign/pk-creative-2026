import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getInitialSiteContent } from '@/lib/server-utils';
import SiteShell from '@/components/public/site-shell';

export const metadata: Metadata = { title: 'Page not found | PK Creative', robots: { index: false, follow: true } };

export default async function NotFound() {
  const content = await getInitialSiteContent();
  return (
    <SiteShell content={content} tone="violet">
      <section className="tone-violet overflow-clip">
        <div className="wrap grid items-center gap-12 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <h1 className="display display-xl">This page doesn&apos;t exist</h1>
            <p className="mt-5 max-w-md text-xl leading-relaxed text-muted-foreground">
              It may have moved, or the link may be wrong. The notebook has a point, though.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-solid">Go to the home page</Link>
              <Link href="/work" className="btn btn-line">See the work</Link>
              <Link href="/services" className="btn btn-line">Services</Link>
            </div>
          </div>
          <Image
            src="/desk/notebook-orange.webp"
            alt="Orange notebook with the words The best is yet to come"
            width={620}
            height={865}
            priority
            sizes="(max-width: 767px) 60vw, 26rem"
            className="mx-auto h-auto w-[60%] max-w-[26rem] rotate-6 drop-shadow-2xl md:w-full"
          />
        </div>
      </section>
    </SiteShell>
  );
}
