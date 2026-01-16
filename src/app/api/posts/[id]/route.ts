import { NextRequest, NextResponse } from 'next/server';
import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { postSchema } from '@/lib/validations';
import { calculateReadingTime } from '@/lib/utils';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const { id } = await params;
  const user = session?.user as any;

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const prisma = getRlsPrisma(user);

  try {
    const body = await req.json();
    const validatedData = postSchema.parse(body);

    // RLS will automatically ensure the user can only update their own post
    // If the post belongs to someone else, this will throw a 'Record not found' error
    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        title: validatedData.title,
        slug: validatedData.slug,
        excerpt: validatedData.excerpt,
        content: validatedData.content,
        coverImage: validatedData.coverImage,
        published: validatedData.published,
        featured: validatedData.featured,
        readingTime: calculateReadingTime(validatedData.content),
        tags: {
          set: [],
          connect: validatedData.tags.map(id => ({ id })),
        },
        publishedAt: validatedData.published ? new Date() : null,
      },
    });

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error(error);
    // Prisma error P2025 is "Record to update not found."
    if ((error as any).code === 'P2025') {
      return NextResponse.json({ error: 'Post not found or access denied' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const { id } = await params;
  const user = session?.user as any;

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const prisma = getRlsPrisma(user);

  try {
    // RLS will ensure the user can only delete their own post
    await prisma.post.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error(error);
    if ((error as any).code === 'P2025') {
      return NextResponse.json({ error: 'Post not found or access denied' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
