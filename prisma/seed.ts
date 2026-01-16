import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import 'dotenv/config';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash('password', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'admin@inkwell.blog' },
    update: {},
    create: {
      email: 'admin@inkwell.blog',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN',
      bio: 'Administrator of InkWell Blog',
    },
  });

  console.log({ user });

  const settings = await prisma.settings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      blogName: 'InkWell Blog',
      blogDescription: 'A personal blog about technology and design',
      postsPerPage: 10,
    },
  });

  console.log({ settings });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });