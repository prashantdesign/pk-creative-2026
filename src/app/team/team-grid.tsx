import React from 'react';
import { imgSrc } from '@/lib/image-url';
import type { TeamMember } from '@/types';

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return <p className="text-muted-foreground">Team details are being updated.</p>;
  }

  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-12 text-center">
      {members.map((m) => (
        <li key={m.id} className="reveal w-full max-w-[22rem]">
          {m.photoUrl && (
            <img src={imgSrc(m.photoUrl, 600)} alt={m.name} className="aspect-[4/5] w-full rounded-[1.75rem] bg-secondary object-cover" />
          )}
          <h2 className="display display-md mt-4">{m.name}</h2>
          <p className="text-lg text-muted-foreground">{m.designation}</p>
        </li>
      ))}
    </ul>
  );
}
