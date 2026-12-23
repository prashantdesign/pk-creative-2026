import React from 'react';
import type { WorkItem } from '@/lib/projects';
import SectionHeader from '@/components/public/section-header';
import WorkTile from '@/components/public/work-tile';
import Cutout, { type CutoutId } from '@/components/public/cutout';

/** The line-up: every piece stands on the same ground line and drifts at its own speed. */
const LINEUP: { id: CutoutId; width: string; drift: number; phone?: false }[] = [
  { id: 'weekly', width: 'w-[17%]', drift: 34, phone: false },
  { id: 'parijaat', width: 'w-[28%] md:w-[18%]', drift: 14 },
  { id: 'orange', width: 'w-[36%] md:w-[23%]', drift: 0 },
  { id: 'productivity', width: 'w-[28%] md:w-[18%]', drift: 20 },
  { id: 'green', width: 'w-[17%]', drift: 40, phone: false },
];

export default function DesignWorkSection({ items }: { items: WorkItem[] }) {
  if (items.length === 0) return null;
  const picks = items.slice(0, items.length >= 5 ? 5 : 4);

  return (
    <section id="design-work" className="tone-mist band overflow-clip">
      <div className="wrap">
        <SectionHeader title="Print, packaging and social" center />
        <ul className="mb-16 flex items-end justify-center gap-[2%] md:mb-24">
          {LINEUP.map((p) => (
            <li key={p.id} className={`drift ${p.width} ${p.phone === false ? 'hidden md:block' : ''}`} style={{ '--drift': p.drift } as React.CSSProperties}>
              <Cutout id={p.id} items={items} sizes="(max-width: 767px) 36vw, 280px" />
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
