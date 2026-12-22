import { getInitialSiteContent, getPublicCollection } from '@/lib/server-utils';
import { COPY, plain } from '@/lib/copy';
import type { Project, TeamMember, WebsiteProject } from '@/types';
import { faqJsonLd, HOME_FAQS, webPageJsonLd } from '@/lib/seo';
import JsonLd from '@/components/json-ld';
import HomeClient from '@/components/public/home-client';

// Statically regenerated every 5 minutes: fast for visitors, always crawlable, still CMS-fresh
export const revalidate = 300;

export default async function Home() {
  const [initialSiteContent, sites, projects, team] = await Promise.all([
    getInitialSiteContent(),
    getPublicCollection<WebsiteProject>('pkcreative_websiteProjects'),
    getPublicCollection<Project>('pkcreative_projects'),
    getPublicCollection<TeamMember>('pkcreative_teamMembers'),
  ]);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: plain(initialSiteContent?.seoSettings?.metaTitle, COPY.metaTitle),
            description: plain(initialSiteContent?.seoSettings?.metaDescription, COPY.metaDescription),
            path: '/',
          }),
          faqJsonLd(HOME_FAQS),
        ]}
      />
      <HomeClient initialSiteContent={initialSiteContent} sites={sites} projects={projects} team={team} />
    </>
  );
}
