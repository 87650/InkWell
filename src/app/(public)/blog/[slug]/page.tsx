import { getRlsPrisma, prisma as basePrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { notFound } from 'next/navigation';
import PostContent from '@/components/blog/PostContent';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, Eye } from 'lucide-react';

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      author: true,
      tags: true,
    },
  });

  if (!post) {
    notFound();
  }

  // Increment view count using the security definer function to bypass RLS
  await basePrisma.$executeRaw`SELECT increment_post_views(${post.id})`;

  return (
    <article className="container mx-auto px-4 py-12 max-w-4xl">
      <header className="mb-12">
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <Badge key={tag.slug} variant="primary">
              {tag.name}
            </Badge>
          ))}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
        <div className="flex items-center gap-6 text-gray-500 text-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              {post.author.name[0]}
            </div>
            <span className="font-medium text-gray-900 dark:text-gray-100">{post.author.name}</span>
          </div>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {formatDate(post.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {post.readingTime} min read
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            {post.views + 1} views
          </span>
        </div>
      </header>

      {post.coverImage && (
        <div className="relative aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl">
          <img
            src={post.coverImage}
            alt={post.title}
            className="object-cover w-full h-full"
          />
        </div>
      )}

      <PostContent content={post.content} />

      <footer className="mt-16 pt-8 border-t dark:border-gray-800">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-2xl">
            {post.author.name[0]}
          </div>
          <div>
            <p className="font-bold text-lg">{post.author.name}</p>
            <p className="text-gray-500">{post.author.bio}</p>
          </div>
        </div>
      </footer>
    </article>
  );
}
