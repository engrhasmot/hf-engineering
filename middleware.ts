import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET;
if (!secretKey) {
  throw new Error('JWT_SECRET environment variable is not set.');
}
const encodedKey = new TextEncoder().encode(secretKey);

function isAdminPayload(payload: any): boolean {
  if (payload?.type === 'client') return false;
  if (payload?.type !== undefined && payload?.type !== 'admin') return false;
  if (payload?.role !== 'admin' && payload?.role !== 'editor') return false;
  return typeof payload?.email === 'string' && !!payload.email;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Blog article soft-404 guard: the (client) loading.tsx Suspense
  // boundary streams a 200 shell before the article page can call
  // notFound(), so unknown slugs answered HTTP 200. Check existence
  // here, before streaming starts, and answer a real 404. Valid DB
  // posts and built-in guides pass through untouched; a lookup
  // failure also passes through so the page keeps its own honest
  // guide/500 handling instead of a false 404.
  const blogMatch = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (blogMatch) {
    try {
      const lookup = await fetch(
        new URL(`/api/blog/${blogMatch[1]}`, request.url),
        { headers: { accept: "application/json" }, cache: "no-store" }
      );
      if (lookup.status === 404) {
        return NextResponse.rewrite(
          new URL("/blog-article-not-found", request.url),
          {
            status: 404,
            headers: { "x-robots-tag": "noindex, nofollow" },
          }
        );
      }
    } catch {
      // Lookup unreachable: fall through to the article page.
    }
    return NextResponse.next();
  }

  // Protect all /admin routes except /admin/login
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const token = request.cookies.get('admin_token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      const { payload } = await jwtVerify(token, encodedKey);
      if (!isAdminPayload(payload)) throw new Error('not admin');
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }
  
  // Protect /api/admin routes
  if (pathname.startsWith('/api/admin')) {
    const token = request.cookies.get('admin_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
      const { payload } = await jwtVerify(token, encodedKey);
      if (!isAdminPayload(payload)) throw new Error('not admin');
      return NextResponse.next();
    } catch (error) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/blog/:slug'],
};
