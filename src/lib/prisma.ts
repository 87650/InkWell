import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const prismaClientSingleton = () => {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
};

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

const basePrisma = globalThis.prisma ?? prismaClientSingleton();

export const prisma = basePrisma;

if (process.env.NODE_ENV !== 'production') globalThis.prisma = basePrisma;

export default prisma;

/**
 * Returns a Prisma client that enforces RLS by setting session variables.
 * Should be used in API routes and Server Actions where user context is available.
 */
export function getRlsPrisma(user?: { id: string; role: string }) {
  return basePrisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ args, query }) {
          const userId = user?.id || '';
          const role = user?.role || 'GUEST';

          return basePrisma.$transaction(async (tx) => {
            // Set session variables for RLS
            // We use $executeRawUnsafe because $executeRaw with parameters might not work for SET LOCAL in all PG versions/drivers
            await tx.$executeRawUnsafe(`SET LOCAL app.current_user_id = '${userId.replace(/'/g, "''")}';`);
            await tx.$executeRawUnsafe(`SET LOCAL app.current_user_role = '${role.replace(/'/g, "''")}';`);
            
            return query(args);
          });
        },
      },
    },
  });
}