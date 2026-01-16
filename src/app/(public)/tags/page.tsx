import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';

export default async function TagsPage() {
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  const tags = await prisma.tag.findMany({
    orderBy: { name: 'asc' },
    include: {
      _count: {
        select: { posts: { where: { published: true } } },
      },
    },
  });


  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Tags</h1>
        <p className="text-gray-600 dark:text-gray-400">Browse all topics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tags.map((tag) => (
          <Link key={tag.id} href={`/tags/${tag.slug}`}>
            <Card hoverable className="text-center">
              <div 
                className="h-12 w-12 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: `${tag.color}20`, color: tag.color }}
              >
                <TagIcon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg mb-1">{tag.name}</h3>
              <p className="text-sm text-gray-500">{tag._count.posts} posts</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
