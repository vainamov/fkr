import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';

export default function middleware(req: NextRequest) {
  const intlMiddleware = createMiddleware({
    defaultLocale: 'en',
    locales: ['en', 'de'],
    localePrefix: 'never',
  });

  const response = intlMiddleware(req);

  const rewrite = response.headers.get('x-middleware-rewrite') || req.url;

  if (!rewrite.match(/\/(@[a-z0-9_])/i)) {
    return response;
  }

  response.headers.set(
    'x-middleware-rewrite',
    rewrite.replace(/\/(@([a-z0-9_]))/i, '/profile/$2')
  );

  return response;
}

export const config = {
  // Skip all paths that should not be internationalized. This example skips the
  // folders "api", "_next" and all files with an extension (e.g. favicon.ico)
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
