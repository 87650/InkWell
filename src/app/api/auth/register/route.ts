import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { loginSchema } from '@/lib/validations';
import { z } from 'zod';

const registerSchema = loginSchema.extend({
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

export async function POST(req: NextRequest) {
  try {
    const userCount = await prisma.user.count();
    
    // Disable registration if an admin already exists
    if (userCount > 0) {
      return NextResponse.json(
        { error: 'Registration is currently disabled.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { email, password, name } = registerSchema.parse(body);
    
    // ... rest of the code

    const exists = await prisma.user.findUnique({
      where: { email },
    });

    if (exists) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: 'ADMIN', // The first user is always an admin
      },
    });

    return NextResponse.json({ message: 'Admin user created successfully' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
