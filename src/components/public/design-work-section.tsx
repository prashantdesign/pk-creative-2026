import React from 'react';
import type { WorkItem } from '@/lib/projects';
import SectionHeader from '@/components/public/section-header';
import WorkTile from '@/components/public/work-tile';
import Cutout, { type CutoutId } from '@/components/public/cutout';

/** A hand of covers, all the same height. Lettering sits on the side that stays uncovered. `k` is the place from the centre. */
const FAN: { id: CutoutId; k: number }[] = [
  { id: 'productivity', k: -2 },
  { id: 'green', k: -1 },
  { id: 'orange', k: 0 },
  { id: 'parijaat', k: 1 },
  { id: 'weekly', k: 2 },
];

export default function DesignWorkSection({ items }: { items: WorkItem[] }) {
  if (items.length === 0) return null;
  const picks = items.slice(0, items.length >= 5 ? 5 : 4);

  return (
    <section id="design-work" className="tone-mist band overflow-clip">
      <div className="wrap">
        <SectionHeader title="Print, packaging and social" center />
        <ul className="fan">
          {FAN.map((p) => (
            <li key={p.id} className={Math.abs(p.k) === 2 ? 'fan-outer' : undefined} style={{ '--k': p.k, '--a': Math.abs(p.k) } as React.CSSProperties}>
              <Cutout id={p.id} items={items} sizes="(max-width: 767px) 42vw, 300px" />
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-6 md:gap-x-5 md:gap-y-10">
          {picks.map((item, i) => (
            <li
              key={item.slug}
              className={`reveal ${picks.length === 5 ? (i < 2 ? 'md:col-span-3' : 'md:col-span-2') : 'md:col-span-3'} ${picks.length === 5 && i === 0 ? 'col-span-2' : ''}`}
              style={{ '--i': i < 2 ? i : i - 2 } as React.CSSProperties}
            >
              <WorkTile item={item} width={i < 2 ? 1200 : 800} className={picks.length === 5 && i === 0 ? 'aspect-[4/3]' : i < 2 ? 'aspect-square md:aspect-[4/3]' : 'aspect-square'} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
