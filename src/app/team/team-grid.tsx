import React from 'react';
import { imgSrc } from '@/lib/image-url';
import type { TeamMember } from '@/types';

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return <p className="text-muted-foreground">Team details are being updated.</p>;
  }

  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((m) => (
        <li key={m.id}>
          {m.photoUrl && (
            <img src={imgSrc(m.photoUrl, 600)} alt={m.name} className="aspect-[4/5] w-full rounded-2xl bg-secondary object-cover" />
          )}
          <h2 className="display display-md mt-4">{m.name}</h2>
          <p className="text-lg text-muted-foreground">{m.designation}</p>
        </li>
      ))}
    </ul>
  );
}
