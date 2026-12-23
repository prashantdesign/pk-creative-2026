import { cache } from 'react';
import type { Project, ProjectCategory, SiteContent } from '@/types';
import { toWorkItems, type WorkItem } from '@/lib/projects';

const DOC_PATH = 'pkcreative_siteContent/global';

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  timestampValue?: string;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

/** Converts a Firestore REST "typed value" tree into plain JS. */
function decodeValue(v: FirestoreValue): unknown {
  if (v === undefined || v === null) return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue?.values || []).map(decodeValue);
  if ('mapValue' in v) return decodeFields(v.mapValue?.fields || {});
  return undefined;
}

function decodeFields(fields: Record<string, FirestoreValue>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decodeValue(v)]));
}

/**
 * Loads the public site-content document on the server.
 *
 * Uses the Firestore REST API (public-read per firestore.rules) so it works on any host
 * (Vercel included) without service-account credentials, and is cached by the Next.js
 * data cache so pages can be statically regenerated instead of rendered per request.
 */
export const getInitialSiteContent = cache(async (): Promise<SiteContent | null> => {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return null;

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${DOC_PATH}`;
    const response = await fetch(url, { next: { revalidate: 300, tags: ['site-content'] } });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data?.fields) return null;
    return decodeFields(data.fields) as unknown as SiteContent;
  } catch (error) {
    console.error('Failed to load site content on the server:', error);
    return null;
  }
});

/** Public-read collection, ordered by its `order` field. Empty on any failure. */
export const getPublicCollection = cache(async <T>(name: string): Promise<T[]> => {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return [];

  type Page = { documents?: { name: string; fields?: Record<string, FirestoreValue> }[]; nextPageToken?: string };
  try {
    const documents: NonNullable<Page['documents']> = [];
    let token = '';
    do {
      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${name}?pageSize=200${token ? `&pageToken=${encodeURIComponent(token)}` : ''}`;
      const response = await fetch(url, { next: { revalidate: 300 } });
      if (!response.ok) return [];
      const page: Page = await response.json();
      documents.push(...(page.documents || []));
      token = page.nextPageToken || '';
    } while (token);

    return documents
      .map((d) => ({ id: d.name.split('/').pop(), ...decodeFields(d.fields || {}) }) as unknown as T & { order?: number })
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  } catch (error) {
    console.error(`Failed to load ${name}:`, error);
    return [];
  }
}) as <T>(name: string) => Promise<T[]>;

/** Design work, grouped by job and ready to show. */
export const getWorkItems = cache(async (): Promise<WorkItem[]> => {
  const [projects, categories] = await Promise.all([
    getPublicCollection<Project>('pkcreative_projects'),
    getPublicCollection<ProjectCategory>('pkcreative_projectCategories'),
  ]);
  return toWorkItems(projects, categories);
});
