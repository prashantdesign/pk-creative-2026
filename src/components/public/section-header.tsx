import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title?: string;
  description?: string;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, description, className }) => {
  if (!title && !description) return null;

  return (
    <div className={cn('mb-10 max-w-3xl md:mb-12', className)}>
      {title && <h2 className="font-headline text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">{title}</h2>}
      {description && <p className="mt-4 max-w-xl text-lg text-muted-foreground">{description}</p>}
    </div>
  );
};

export default SectionHeader;
