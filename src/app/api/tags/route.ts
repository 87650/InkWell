import { NextRequest, NextResponse } from 'next/server';
import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { tagSchema } from '@/lib/validations';

export async function POST(req: NextRequest) {
  const session = await auth();
  const user = session?.user as any;

  if (user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const prisma = getRlsPrisma(user);

  try {
    const body = await req.json();
    const validatedData = tagSchema.parse(body);

    const tag = await prisma.tag.create({
      data: validatedData,
    });

    return NextResponse.json(tag);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  const session = await auth();
  const prisma = getRlsPrisma(session?.user as any);

  try {
    const tags = await prisma.tag.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { posts: true },
        },
      },
    });

    return NextResponse.json(tags);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
