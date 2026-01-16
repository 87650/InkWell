import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, Eye, Tag, Users, CheckCircle, Clock, Plus, Tag as TagIcon } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboard() {
  const session = await auth();
  const user = session?.user as any;
  const prisma = getRlsPrisma(user);

  // Stats are automatically filtered by RLS based on the user session
  const [totalPosts, publishedPosts, draftPosts, totalViewsResult, tagsCount, usersCount] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { published: true } }),
    prisma.post.count({ where: { published: false } }),
    prisma.post.aggregate({ _sum: { views: true } }),
    prisma.tag.count(),
    user.role === 'ADMIN' ? prisma.user.count() : Promise.resolve(0),
  ]);

  const recentPosts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const stats = [
    { label: 'Total Posts', value: totalPosts, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Published', value: publishedPosts, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Drafts', value: draftPosts, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { label: 'Total Views', value: totalViewsResult._sum.views || 0, icon: Eye, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500">Welcome back! Here's what's happening with your blog.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-4">
            <div className={`${stat.bg} p-3 rounded-xl`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Recent Posts</h2>
            <Link href="/admin/posts">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {recentPosts.length === 0 ? (
              <p className="text-center py-8 text-gray-500">No posts yet. Create your first one!</p>
            ) : (
              recentPosts.map((post) => (
                <div key={post.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div>
                    <p className="font-medium">{post.title}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString()} · {post.views} views
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${post.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-bold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/admin/posts/new" className="block">
              <Button fullWidth className="justify-start gap-2" variant="outline">
                <Plus className="h-4 w-4" /> New Post
              </Button>
            </Link>
            {user?.role === 'ADMIN' && (
              <Link href="/admin/tags" className="block">
                <Button fullWidth className="justify-start gap-2" variant="outline">
                  <TagIcon className="h-4 w-4" /> Manage Tags
                </Button>
              </Link>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}