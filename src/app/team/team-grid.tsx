import React from 'react';
import { imgSrc } from '@/lib/image-url';
import type { TeamMember } from '@/types';

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return <p className="text-muted-foreground">Team details are being updated.</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
      {members.map((m) => (
        <li key={m.id}>
          {m.photoUrl && (
            <img src={imgSrc(m.photoUrl, 600)} alt={m.name} className="aspect-[4/5] w-full rounded-xl bg-secondary object-cover" />
          )}
          <h2 className="mt-3 font-headline text-lg font-semibold">{m.name}</h2>
          <p className="text-sm text-muted-foreground">{m.designation}</p>
        </li>
      ))}
    </ul>
  );
}
