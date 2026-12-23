import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({ title, description, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 md:mb-14', className)}>
      <h2 className="display display-lg max-w-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
