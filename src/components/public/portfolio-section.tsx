'use client';

import { PKSectionLoader } from '@/components/pk-loader';
import { imgSrc } from '@/lib/image-url';
import React, { useMemo, useState } from 'react';
import type { SiteContent, Project, ProjectCategory } from '@/types';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Skeleton } from '../ui/skeleton';

interface PortfolioSectionProps {
  content: SiteContent | null;
  onProjectClick: (project: Project) => void;
  hideHeader?: boolean;
}

/** Entries that share a title are one job: show one tile and put all their images in it. */
function groupByTitle(projects: Project[]): Project[] {
  const groups = new Map<string, Project>();
  for (const p of projects) {
    const key = p.title?.trim().toLowerCase() || p.id;
    const first = groups.get(key);
    if (!first) {
      groups.set(key, p);
      continue;
    }
    const images = [...(first.projectImages || []), p.imageUrl, ...(p.projectImages || [])];
    groups.set(key, { ...first, projectImages: Array.from(new Set(images.filter((i) => i && i !== first.imageUrl))) });
  }
  return Array.from(groups.values());
}

export default function PortfolioSection({ content, onProjectClick, hideHeader = false }: PortfolioSectionProps) {
  const firestore = useFirestore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const projectsQuery = useMemoFirebase(() => 
    firestore ? query(collection(firestore, 'pkcreative_projects'), orderBy('order', 'asc')) : null
  , [firestore]);

  const categoriesQuery = useMemoFirebase(() => 
    firestore ? query(collection(firestore, 'pkcreative_projectCategories'), orderBy('order', 'asc')) : null
  , [firestore]);

  const { data: projects, isLoading: projectsLoading } = useCollection<Project>(projectsQuery);
  const { data: categories, isLoading: categoriesLoading } = useCollection<ProjectCategory>(categoriesQuery);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    const inCategory = selectedCategory === 'all' ? projects : projects.filter(p => p.projectCategoryId === selectedCategory);
    return groupByTitle(inCategory);
  }, [projects, selectedCategory]);

  const isLoading = projectsLoading || categoriesLoading;

  return (
    <section id="work" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        {!hideHeader && (
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-black tracking-tighter mb-4 animate-fade-in-up">
                {content?.portfolioSectionTitle || 'Selected Work'}
              </h2>
              {content?.portfolioSectionDescription && (
                <p className="text-xl text-muted-foreground animate-fade-in-up animation-delay-300">
                  {content.portfolioSectionDescription}
                </p>
              )}
            </div>
          </div>
        )}

        {isLoading ? (
          <PKSectionLoader label="Loading projects" minHeight={420} />
        ) : (
          <>
            <div className="flex flex-wrap gap-3 mb-12 animate-fade-in-up animation-delay-600">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
                className="rounded-lg px-5"
              >
                All
              </Button>
              {categories?.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="rounded-lg px-5"
                >
                  {cat.name.replace(/\bAi\b/g, 'AI')}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const title = project.title?.trim();
                const description = project.description?.trim();
                return (
                  <button type="button" key={project.id} onClick={() => onProjectClick(project)} className="group text-left">
                    <img
                      src={imgSrc(project.imageUrl, 1000)}
                      alt={`${title} - PK Creative project`}
                      decoding="async"
                      loading="lazy"
                      className="h-auto w-full rounded-xl bg-secondary"
                    />
                    <h3 className="mt-3 font-headline text-lg font-semibold group-hover:text-primary">{title}</h3>
                    {description && description !== title && (
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{description}</p>
                    )}
                  </button>
                );
              })}
            </div>
             {filteredProjects.length === 0 && (
                <div className="text-center col-span-full py-24 text-muted-foreground border border-dashed rounded-3xl">
                    No projects found in this category.
                </div>
             )}
          </>
        )}
      </div>
    </section>
  );
}
