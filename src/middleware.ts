// MIDDLEWARE TEMPORARILY DISABLED FOR DEVELOPMENT
// Re-enable when backend authentication is ready
// This allows faster development without authentication roadblocks

import { NextRequest, NextResponse } from 'next/server';

// Define protected and public routes
const _PROTECTED_ROUTES = ['/workspace'];
const _PUBLIC_ROUTES = ['/login', '/register', '/'];
const _AUTH_ROUTES = ['/login', '/register'];

export function middleware(_request: NextRequest) {
  // TEMPORARILY DISABLED - Allow all routes during development
  // TODO: Re-enable when backend authentication is implemented
  return NextResponse.next();
  
  /* ORIGINAL MIDDLEWARE CODE (COMMENTED OUT)
  const { pathname } = request.nextUrl;
  
  // Development bypass - allow access to workspace in development mode
  if (process.env.NODE_ENV === 'development') {
    // Check for development bypass query parameter
    const devBypass = request.nextUrl.searchParams.get('dev');
    if (devBypass === 'true') {
      // Allow access to all routes in development with dev=true
      return NextResponse.next();
    }
    
    // Check for login testing bypass
    const loginTest = request.nextUrl.searchParams.get('login-test');
    if (loginTest === 'true') {
      // Allow access to login routes even if authenticated
      return NextResponse.next();
    }
  }
  
  // Basic token presence check (not validation - that's backend's job)
  const token = request.cookies.get('auth_token')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '');
  
  // Check if user data exists in cookies (for server-side auth check)
  const hasUserData = request.cookies.get('user_data')?.value;

  // Simple authentication check (just presence, not validation)
  const isAuthenticated = !!(token || hasUserData);

  // Check if current path is a protected route
  const isProtectedRoute = PROTECTED_ROUTES.some(route => 
    pathname.startsWith(route)
  );

  // Check if current path is an auth route (login/register)
  const isAuthRoute = AUTH_ROUTES.some(route => 
    pathname.startsWith(route)
  );

  // Check if current path is a public route
  const isPublicRoute = PUBLIC_ROUTES.some(route => 
    pathname.startsWith(route)
  );
  
  // Debug logging in development
  if (process.env.NODE_ENV === 'development') {
    console.log('🔍 Middleware auth check:', {
      pathname,
      hasToken: !!token,
      hasUserData: !!hasUserData,
      isAuthenticated,
      isProtectedRoute,
      isAuthRoute
    });
  }

  // Handle API routes separately
  if (pathname.startsWith('/api')) {
    // For API routes, let backend handle authentication
    return NextResponse.next();
  }

  // Handle static files and Next.js internal routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Redirect authenticated users away from auth pages
  // Only redirect from /login and /register, not from specific steps
  if (isAuthRoute && isAuthenticated && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL('/workspace/dashboard', request.url));
  }

  // Protect workspace routes - redirect to login if not authenticated
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Allow authenticated users to access workspace routes
  if (isProtectedRoute && isAuthenticated) {
    return NextResponse.next();
  }

  // Allow access to public routes
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // For any other routes, allow access (fallback)
  return NextResponse.next();
  */
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}; 