import React from 'react';
import { WhatsAppIcon } from '@/components/public/icons';
import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getInitialSiteContent, getWorkItems } from '@/lib/server-utils';
import { whatsappHref } from '@/lib/copy';
import { normalizeImageUrl } from '@/lib/image-url';
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, SITE_URL } from '@/lib/seo';
import SiteShell from '@/components/public/site-shell';
import ProjectGallery from '@/components/public/project-gallery';
import WorkTile from '@/components/public/work-tile';
import CtaBand from '@/components/public/cta-band';
import JsonLd from '@/components/json-ld';

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

async function findItem(slug: string) {
  const items = await getWorkItems();
  // No projects at all means the content could not be loaded. Failing here keeps the last good
  // version of the page online; a 404 would replace it.
  if (items.length === 0 && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) throw new Error('Projects could not be loaded');
  return { items, item: items.find((i) => i.slug === slug) };
}

export async function generateStaticParams() {
  return (await getWorkItems()).map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { item } = await findItem((await params).slug);
  if (!item) return {};
  return buildMetadata({
    title: `${item.title} | PK Creative`,
    description: `${item.title}${item.category ? `, ${item.category.toLowerCase()} design` : ''} by PK Creative, Ahmedabad. See all ${item.images.length} images.`,
    path: `/work/${item.slug}`,
    image: normalizeImageUrl(item.cover, 1200),
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const [{ items, item }, content] = await Promise.all([findItem(slug), getInitialSiteContent()]);
  if (!item) notFound();

  const at = items.indexOf(item);
  const more = [...items.slice(at + 1), ...items.slice(0, at)].slice(0, 3);
  const path = `/work/${item.slug}`;
  const whatsapp = whatsappHref(content);
  const story = [
    { title: 'The problem', text: item.problem },
    { title: 'What I did', text: item.solution },
    { title: 'The result', text: item.outcome },
  ].filter((s) => s.text);

  return (
    <SiteShell content={content}>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: item.title,
            description: item.description || item.title,
            url: absoluteUrl(path),
            image: item.images.slice(0, 6).map((i) => normalizeImageUrl(i, 1200)),
            creator: { '@id': `${SITE_URL}/#organization` },
          },
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }, { name: item.title, path }]),
        ]}
      />
      <article className="wrap pb-12 pt-5 md:pb-20 md:pt-8">
        <Link href="/work" className="inline-flex min-h-11 items-center font-medium text-muted-foreground hover:text-foreground">
          <ChevronLeft aria-hidden className="-ml-1 mr-1 h-5 w-5" /> All work
        </Link>
        <div className="mb-10 mt-3 grid gap-x-12 gap-y-6 md:mb-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <h1 className="display display-xl settle">{item.title}</h1>
          <div className="text-lg">
            {item.description && <p className="mb-4 whitespace-pre-line leading-relaxed">{item.description}</p>}
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
              {item.category && (<><dt className="text-muted-foreground">Type</dt><dd className="font-medium">{item.category}</dd></>)}
              {item.tools.length > 0 && (<><dt className="text-muted-foreground">Made with</dt><dd className="font-medium">{item.tools.join(', ')}</dd></>)}
            </dl>
            {item.url && (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-6">Visit the live site</a>
            )}
          </div>
        </div>

        <ProjectGallery title={item.title} images={item.images} />

        {story.length > 0 && (
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {story.map((s) => (
              <section key={s.title} className="tile reveal p-7 md:p-8">
                <h2 className="display display-md">{s.title}</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">{s.text}</p>
              </section>
            ))}
          </div>
        )}
      </article>

      {more.length > 0 && (
        <section className="pb-12 md:pb-20" aria-labelledby="more-work">
          <h2 id="more-work" className="wrap display display-lg mb-8 text-center">More work</h2>
          <ul className={`wrap grid gap-x-5 gap-y-8 ${more.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {more.map((m) => (
              <li key={m.slug} className="reveal"><WorkTile item={m} className="aspect-[4/3] md:aspect-square" /></li>
            ))}
          </ul>
        </section>
      )}
      <CtaBand title="Need something like this?">
        <Link href="/contact" className="btn btn-solid">Get a free quote</Link>
        {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsAppIcon /> WhatsApp me</a>}
      </CtaBand>
    </SiteShell>
  );
}
