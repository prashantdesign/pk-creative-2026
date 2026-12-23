'use client';

import React, { useState } from 'react';
import type { WorkItem } from '@/lib/projects';
import WorkTile from '@/components/public/work-tile';
import FilterChips from '@/components/public/filter-chips';

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const [category, setCategory] = useState('all');
  const names = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
  const shown = category === 'all' ? items : items.filter((i) => i.category === category);
  // Rows of three; the first row or two hold wider pairs when needed so the last row is never short
  const half = [0, 4, 2][shown.length % 3];

  return (
    <>
      {names.length > 1 && (
        <div className="mb-10 flex justify-center">
          <FilterChips label="Filter projects" options={[{ id: 'all', name: 'All' }, ...names.map((n) => ({ id: n, name: n }))]} value={category} onChange={setCategory} />
        </div>
      )}
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 md:gap-y-10 lg:grid-cols-6">
        {shown.map((item, i) => (
          <li key={item.slug} className={`reveal ${i < half ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            <WorkTile item={item} width={i < half ? 1200 : 800} className={i < half ? 'aspect-square lg:aspect-[4/3]' : 'aspect-square'} />
          </li>
        ))}
      </ul>
    </>
  );
}
