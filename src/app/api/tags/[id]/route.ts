import { NextRequest, NextResponse } from 'next/server';
import { getRlsPrisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { tagSchema } from '@/lib/validations';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const user = session?.user as any;

  if (user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const prisma = getRlsPrisma(user);
  const { id } = await params;

  try {
    const body = await req.json();
    const validatedData = tagSchema.parse(body);

    const tag = await prisma.tag.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json(tag);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const user = session?.user as any;

  if (user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const prisma = getRlsPrisma(user);
  const { id } = await params;

  try {
    await prisma.tag.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Tag deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
