import type { Project, ProjectCategory } from '@/types';

/** One piece of design work as the public site shows it. */
export interface WorkItem {
  slug: string;
  title: string;
  description: string;
  cover: string;
  images: string[];
  tools: string[];
  category: string;
  problem?: string;
  solution?: string;
  outcome?: string;
  url?: string;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Entries that share a title are one job: show one item and put all their images in it. */
export function toWorkItems(projects: Project[], categories: ProjectCategory[] = []): WorkItem[] {
  const names = new Map(categories.map((c) => [c.id, c.name.trim().replace(/\bAi\b/g, 'AI')]));
  const items = new Map<string, WorkItem>();

  for (const p of projects) {
    const title = p.title?.trim();
    const slug = title ? slugify(title) || p.id : '';
    if (!slug || !p.imageUrl) continue;

    const images = [p.imageUrl, ...(p.projectImages || [])].filter(Boolean);
    const existing = items.get(slug);
    if (existing) {
      existing.images = Array.from(new Set([...existing.images, ...images]));
      continue;
    }

    const description = p.description?.trim() || '';
    items.set(slug, {
      slug,
      title,
      description: description.toLowerCase() === title.toLowerCase() ? '' : description,
      cover: p.imageUrl,
      images: Array.from(new Set(images)),
      tools: (p.toolsUsed || '').split(',').map((t) => t.trim()).filter(Boolean),
      category: names.get(p.projectCategoryId) || '',
      problem: p.problem?.trim() || undefined,
      solution: p.solution?.trim() || undefined,
      outcome: p.outcome?.trim() || undefined,
      url: p.projectUrl?.trim() || undefined,
    });
  }
  return Array.from(items.values());
}
