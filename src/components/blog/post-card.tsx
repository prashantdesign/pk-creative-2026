import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { getCategory } from '@/content/categories';
import type { BlogPost } from '@/lib/posts';

export default function PostCard({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col gap-3 border-t-2 border-foreground pt-4"
    >
      <span className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="font-bold text-primary">{cat?.name}</span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{post.readMinutes} min read</span>
      </span>
      <h2 className="font-headline text-xl font-extrabold leading-snug tracking-tight group-hover:text-primary">{post.title}</h2>
      <p className="line-clamp-3 leading-relaxed text-muted-foreground">{post.description}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary">
        Read guide <ArrowUpRight className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  );
}
