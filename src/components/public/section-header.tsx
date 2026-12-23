import React from 'react';
import { cn } from '@/lib/utils';

export default function SectionHeader({ title, description, className, center }: { title: string; description?: string; className?: string; center?: boolean }) {
  return (
    <div className={cn('reveal mb-10 md:mb-16', center && 'text-center', className)}>
      <h2 className={cn('display display-lg max-w-4xl', center && 'mx-auto')}>{title}</h2>
      {description && <p className={cn('mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl', center && 'mx-auto')}>{description}</p>}
    </div>
  );
}
