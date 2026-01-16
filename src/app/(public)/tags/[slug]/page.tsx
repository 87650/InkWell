import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { notFound } from 'next/navigation';
import PostCard from '@/components/blog/PostCard';

export default async function TagPostsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  const tag = await prisma.tag.findUnique({
    where: { slug },
    include: {
      posts: {
        where: { published: true },
        include: { tags: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  });


  if (!tag) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div 
            className="h-10 w-10 rounded-full" 
            style={{ backgroundColor: tag.color }}
          />
          <h1 className="text-4xl font-bold">{tag.name}</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          {tag.posts.length} posts matching this tag
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tag.posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
