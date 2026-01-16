import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import PostCard from '@/components/blog/PostCard';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default async function HomePage() {
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  let posts: any[] = [];
  let featuredPost: any = null;

  try {
    posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: { tags: true },
    });

    featuredPost = await prisma.post.findFirst({
      where: { published: true, featured: true },
      orderBy: { createdAt: 'desc' },
      include: { tags: true },
    }) || posts[0];
  } catch (e) {
    console.error("Database error:", e);
  }


  const latestPosts = posts.filter(p => p.id !== featuredPost?.id).slice(0, 6);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center py-20 bg-indigo-50 dark:bg-slate-800/50 rounded-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-indigo-950 dark:text-indigo-50">Welcome to InkWell</h1>
        <p className="text-xl text-indigo-900/70 dark:text-indigo-100/70 mb-10 max-w-2xl mx-auto">
          A place for thoughts, ideas, and stories about modern web development and design.
        </p>
        <Link href="/blog">
          <Button size="lg">Start Reading →</Button>
        </Link>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8">Featured Post</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <Link href={`/blog/${featuredPost.slug}`} className="relative aspect-video rounded-2xl overflow-hidden shadow-xl bg-gray-200">
              {featuredPost.coverImage ? (
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
              )}
            </Link>
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {featuredPost.tags.map((tag: any) => (
                  <span key={tag.slug} className="text-sm font-medium text-indigo-600 px-3 py-1 bg-indigo-100 rounded-full">
                    {tag.name}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${featuredPost.slug}`}>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 hover:text-indigo-600 transition-colors">
                  {featuredPost.title}
                </h3>
              </Link>
              <p className="text-gray-500 text-lg mb-6 line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center text-sm text-gray-400 gap-6">
                <span>{new Date(featuredPost.createdAt).toLocaleDateString()}</span>
                <span>{featuredPost.readingTime} min read</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Posts */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Latest Posts</h2>
          <Link href="/blog" className="text-indigo-600 hover:underline font-medium">View All →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          {latestPosts.length === 0 && !featuredPost && (
            <div className="col-span-full text-center py-10 bg-gray-50 rounded-xl">
              <p className="text-gray-500 italic">No posts yet. Create some in the admin panel!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}