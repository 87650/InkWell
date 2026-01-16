import { NextRequest, NextResponse } from 'next/server';
import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { postSchema } from '@/lib/validations';
import { calculateReadingTime } from '@/lib/utils';

export async function POST(req: NextRequest) {
  const session = await auth();
  const user = session?.user as any;

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const prisma = getRlsPrisma(user);

  try {
    const body = await req.json();
    const validatedData = postSchema.parse(body);

    const post = await prisma.post.create({
      data: {
        title: validatedData.title,
        slug: validatedData.slug,
        excerpt: validatedData.excerpt,
        content: validatedData.content,
        coverImage: validatedData.coverImage,
        published: validatedData.published,
        featured: validatedData.featured,
        readingTime: calculateReadingTime(validatedData.content),
        authorId: user.id,
        tags: {
          connect: validatedData.tags.map(id => ({ id })),
        },
        publishedAt: validatedData.published ? new Date() : null,
      },
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const session = await auth();
  const user = session?.user as any;
  const prisma = getRlsPrisma(user);
  
  const { searchParams } = new URL(req.url);
  const published = searchParams.get('published');

  try {
    let whereClause: any = {};
    
    if (published) {
      whereClause.published = published === 'true';
    }

    // With RLS, we don't strictly need to manually filter by authorId anymore,
    // but keeping it here for explicit behavior is fine. 
    // RLS will enforce it even if we forget.

    const posts = await prisma.post.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      include: { tags: true },
    });

    return NextResponse.json(posts);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
