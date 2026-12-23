import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { getCategory } from '@/content/categories';
import type { BlogPost } from '@/lib/posts';

export default function PostCard({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="tile group flex h-full flex-col gap-3 p-7 transition-transform duration-700 ease-out-expo hover:scale-[1.02]"
    >
      <span className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="font-semibold text-primary">{cat?.name}</span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{post.readMinutes} min read</span>
      </span>
      <h2 className="display text-[1.375rem] !leading-snug">{post.title}</h2>
      <p className="line-clamp-3 leading-relaxed text-muted-foreground">{post.description}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary">
        Read guide <ArrowUpRight className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  );
}
