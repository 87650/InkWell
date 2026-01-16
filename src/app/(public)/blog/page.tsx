import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import PostCard from '@/components/blog/PostCard';
import { Card } from '@/components/ui/Card';

export default async function BlogPage() {
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    include: { tags: true },
  });

  const tags = await prisma.tag.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Blog</h1>
        <p className="text-gray-600 dark:text-gray-400">All articles and posts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            {posts.length === 0 && (
              <p className="col-span-full text-center py-20 text-gray-500 italic">
                No posts found yet. Check back later!
              </p>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <Card>
            <h3 className="font-bold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span 
                  key={tag.id}
                  className="px-3 py-1 bg-gray-100 hover:bg-indigo-100 rounded-full text-sm font-medium transition-colors cursor-pointer"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
