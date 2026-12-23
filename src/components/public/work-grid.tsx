'use client';

import React, { useState } from 'react';
import type { WorkItem } from '@/lib/projects';
import WorkTile from '@/components/public/work-tile';
import FilterChips from '@/components/public/filter-chips';

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const [category, setCategory] = useState('all');
  const names = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
  const shown = category === 'all' ? items : items.filter((i) => i.category === category);

  return (
    <>
      {names.length > 1 && (
        <div className="mb-8">
          <FilterChips label="Filter projects" options={[{ id: 'all', name: 'All' }, ...names.map((n) => ({ id: n, name: n }))]} value={category} onChange={setCategory} />
        </div>
      )}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {shown.map((item) => (
          <li key={item.slug}>
            <WorkTile item={item} className="aspect-square rounded-2xl" />
          </li>
        ))}
      </ul>
    </>
  );
}
