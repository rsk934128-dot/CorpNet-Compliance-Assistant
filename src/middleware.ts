import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // These are public agreement pages that should be accessible.
  const publicPaths = ['/login', '/'];

  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  }

  // All other paths under /dashboard/* are protected.
  if (pathname.startsWith('/dashboard')) {
    // Logic to check for authentication token can be added here.
    // For now, we will allow access for demonstration.
    // In a real app, you'd verify a token and redirect to '/login' if invalid.
  }

  return NextResponse.next();
}

export const config = {
  // Match all paths except for static files and API routes.
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
