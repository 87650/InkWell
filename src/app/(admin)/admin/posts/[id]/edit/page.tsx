import { getRlsPrisma } from '@/lib/prisma';
import PostForm from '@/components/admin/PostForm';
import { notFound } from 'next/navigation';
import { auth } from '@/lib/auth';

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const user = session?.user as any;

  if (!user) {
    notFound();
  }

  const prisma = getRlsPrisma(user);
  const { id } = await params;
  
  const [post, tags] = await Promise.all([
    prisma.post.findUnique({
      where: { id },
      include: { tags: true },
    }),
    prisma.tag.findMany({
      orderBy: { name: 'asc' },
    }),
  ]);


  if (!post) {
    notFound();
  }

  // Security check: Only author or ADMIN can edit
  if (post.authorId !== user.id && user.role !== 'ADMIN') {
    notFound();
  }

  return <PostForm initialData={post} tags={tags} />;
}
