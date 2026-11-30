import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { clerkMiddleware } from '@clerk/nextjs/server';

const clerkEnabled =
  !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && !!process.env.CLERK_SECRET_KEY;

// Kept as a literal: importing session.ts would pull bcrypt/jose into the middleware bundle.
const LEGACY_SESSION_COOKIE = 'memora_session';
const LANDING_PATH = '/landing/index.html';

const showLanding = (req: NextRequest) => new URL(LANDING_PATH, req.url);

// Clerk only parses the session here (so auth() works in route handlers).
// Access control stays in requireAuth, which also accepts the legacy JWT/Bearer fallback.
// Signed-out visitors get the static landing page at "/".
const clerk = clerkMiddleware(async (auth, req) => {
  if (req.nextUrl.pathname !== '/') return;
  const { userId } = await auth();
  if (!userId && !req.cookies.get(LEGACY_SESSION_COOKIE)) {
    return NextResponse.rewrite(showLanding(req));
  }
});

export default function middleware(request: NextRequest, event: Parameters<typeof clerk>[1]) {
  if (clerkEnabled) return clerk(request, event);

  const { pathname } = request.nextUrl;
  if (pathname === '/' && !request.cookies.get(LEGACY_SESSION_COOKIE)) {
    return NextResponse.rewrite(showLanding(request));
  }
  // The landing page links to the Clerk routes; without Clerk keys they map to the built-in forms.
  if (pathname === '/sign-in') return NextResponse.redirect(new URL('/login', request.url));
  if (pathname === '/sign-up') return NextResponse.redirect(new URL('/register', request.url));
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
