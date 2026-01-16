import { getRlsPrisma } from '@/lib/prisma';
import PostForm from '@/components/admin/PostForm';
import { auth } from '@/lib/auth';

export default async function NewPostPage() {
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  const tags = await prisma.tag.findMany({
    orderBy: { name: 'asc' },
  });

  return <PostForm tags={tags} />;
}
