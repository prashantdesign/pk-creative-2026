import type { WebsiteProject } from '@/types';

/**
 * What the site shows for each website, keyed by host.
 *
 * To add a new launch: put a full-page capture in /public/work/full/<host>.webp (960px wide) and a
 * phone capture in /public/work/phone/<host>.webp (520px wide), then add a line here. A website that
 * only exists in the admin panel still appears, using its logo.
 */
const DETAILS: Record<string, { name?: string; about?: string; ground: string; full?: boolean }> = {
  'jawaimumal.com': { name: 'Jawai Mumal', about: 'Hotel, restaurant and safari in Bera, Rajasthan', ground: '#2d4a6d', full: true },
  'captainsofjawai.com': { about: 'Leopard safaris in Jawai, Rajasthan', ground: '#49504a', full: true },
  'lordsofjawai.com': { about: 'Leopard tracking safaris in Jawai, Rajasthan', ground: '#b4522a', full: true },
  'mahanaad.in': { name: 'Mahanaad', about: 'Music academy in Ahmedabad', ground: '#c7a35f', full: true },
  'pk.pkcreative.in': { about: 'Graphic design portfolio', ground: '#e2d3f5' },
  'portfolio.pkcreative.in': { about: '3D portfolio', ground: '#0f3a3d' },
};

/** Sites listed even if not yet added under Websites in the admin panel. */
const EXTRA_SITES: WebsiteProject[] = [{ id: 'lordsofjawai', name: 'Lords of Jawai', url: 'https://lordsofjawai.com/', order: 0 }];

export interface SiteItem {
  id: string;
  name: string;
  url: string;
  host: string;
  about: string;
  ground: string;
  full?: string;
  phone?: string;
  logoUrl?: string;
  own: boolean;
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function toSiteItems(sites: WebsiteProject[]): SiteItem[] {
  const added = EXTRA_SITES.filter((extra) => !sites.some((s) => hostOf(s.url) === hostOf(extra.url)));
  const order = Object.keys(DETAILS);
  const rank = (host: string) => (order.includes(host) ? order.indexOf(host) : -1); // new sites first
  return [...sites, ...added]
    .map((s) => {
      const host = hostOf(s.url);
      const d = DETAILS[host];
      return {
        id: s.id,
        name: d?.name || s.name.trim(),
        url: s.url,
        host,
        about: d?.about || '',
        ground: d?.ground || '#e2d3f5',
        full: d?.full ? `/work/full/${host}.webp` : undefined,
        phone: d ? `/work/phone/${host}.webp` : undefined,
        logoUrl: s.logoUrl,
        own: host.endsWith('pkcreative.in'),
      };
    })
    .sort((a, b) => rank(a.host) - rank(b.host));
}
