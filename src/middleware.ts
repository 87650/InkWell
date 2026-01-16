import NextAuth from "next-auth";
import { authConfig } from "./lib/auth.config";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authRatelimit, uploadRatelimit, searchRatelimit } from "./lib/ratelimit";

const { auth } = NextAuth(authConfig);

export default auth(async (req) => {
  const ip = (req as any).ip ?? "127.0.0.1";
  const { pathname } = req.nextUrl;

  // Rate limiting for auth routes
  if (pathname.startsWith("/api/auth/register") || pathname.startsWith("/api/auth/signin")) {
    if (authRatelimit) {
      const { success, limit, reset, remaining } = await authRatelimit.limit(ip);
      if (!success) {
        return NextResponse.json(
          { error: "Too many requests. Please try again later." },
          { 
            status: 429,
            headers: {
              "X-RateLimit-Limit": limit.toString(),
              "X-RateLimit-Remaining": remaining.toString(),
              "X-RateLimit-Reset": reset.toString(),
            }
          }
        );
      }
    }
  }

  // Rate limiting for upload route
  if (pathname.startsWith("/api/upload")) {
    if (uploadRatelimit) {
      const { success, limit, reset, remaining } = await uploadRatelimit.limit(ip);
      if (!success) {
        return NextResponse.json(
          { error: "Upload limit exceeded. Please try again later." },
          { 
            status: 429,
            headers: {
              "X-RateLimit-Limit": limit.toString(),
              "X-RateLimit-Remaining": remaining.toString(),
              "X-RateLimit-Reset": reset.toString(),
            }
          }
        );
      }
    }
  }

  // Rate limiting for search route
  if (pathname.startsWith("/api/search")) {
    if (searchRatelimit) {
      const { success, limit, reset, remaining } = await searchRatelimit.limit(ip);
      if (!success) {
        return NextResponse.json(
          { error: "Too many search requests. Please slow down." },
          { 
            status: 429,
            headers: {
              "X-RateLimit-Limit": limit.toString(),
              "X-RateLimit-Remaining": remaining.toString(),
              "X-RateLimit-Reset": reset.toString(),
            }
          }
        );
      }
    }
  }

  return NextResponse.next();
});

export const config = {
  // https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
  matcher: ['/((?!_next/static|_next/image|.*\.png$).*)'],
};
