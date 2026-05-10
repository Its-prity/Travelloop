import { auth } from '@/lib/auth/config';

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const role = (req.auth?.user as any)?.role || 'user';

  const isApiAuthRoute = nextUrl.pathname.startsWith('/api/auth');
  const isAdminRoute = nextUrl.pathname.startsWith('/admin') || nextUrl.pathname.startsWith('/api/admin');
  
  const publicRoutes = ['/', '/login', '/register', '/community'];
  const isPublicRoute = publicRoutes.includes(nextUrl.pathname) || (nextUrl.pathname === '/api/community' && req.method === 'GET');

  if (isApiAuthRoute) return;

  if (!isLoggedIn && !isPublicRoute) {
    return Response.redirect(new URL('/login', nextUrl));
  }

  if (isAdminRoute && role !== 'admin') {
    return Response.redirect(new URL('/dashboard', nextUrl));
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
