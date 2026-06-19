import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// 1. Define your protected routes (only your streaming area)
const isProtectedRoute = createRouteMatcher(['/live(.*)']);

export default clerkMiddleware(async (auth, req) => {
  // 2. If the user is trying to access a live stream, make sure they are logged in
  if (isProtectedRoute(req)) {
    await auth.protect(); 
  }
});

export const config = {
  // This matcher handles ignoring public static files automatically
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};