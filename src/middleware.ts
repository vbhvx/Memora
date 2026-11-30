import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { clerkMiddleware } from '@clerk/nextjs/server';

const clerkEnabled =
  !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && !!process.env.CLERK_SECRET_KEY;

// Clerk only parses the session here (so auth() works in route handlers).
// Access control stays in requireAuth, which also accepts the legacy JWT/Bearer fallback.
const clerk = clerkMiddleware();

export default function middleware(request: NextRequest, event: Parameters<typeof clerk>[1]) {
  if (!clerkEnabled) return NextResponse.next();
  return clerk(request, event);
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
