import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { Calendar, Clock } from 'lucide-react';

interface PostCardProps {
  post: {
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string | null;
    createdAt: Date;
    readingTime: number;
    tags: { name: string; slug: string; color: string }[];
  };
}

export default function PostCard({ post }: PostCardProps) {
  const imageUrl = post.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop';

  return (
    <Card hoverable className="flex flex-col h-full">
      <Link href={`/blog/${post.slug}`} className="block relative aspect-video overflow-hidden">
        <img
          src={imageUrl}
          alt={post.title}
          className="object-cover w-full h-full transition-transform hover:scale-105 duration-300"
        />
      </Link>
      <div className="flex flex-col flex-grow p-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag) => (
            <Badge key={tag.slug} variant="primary" size="sm">
              {tag.name}
            </Badge>
          ))}
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-xl font-bold mb-2 hover:text-indigo-600 transition-colors">
            {post.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>
        <div className="flex items-center text-xs text-gray-400 gap-4 mt-auto">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatDate(post.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readingTime} min read
          </span>
        </div>
      </div>
    </Card>
  );
}
