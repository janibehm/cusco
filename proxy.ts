import createMiddleware from 'next-intl/middleware'

import {routing} from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Run on every path except API routes, the embedded Studio, Next internals,
  // and files with an extension (static assets, sitemap, robots, etc.).
  matcher: ['/((?!api|studio|_next|_vercel|.*\\..*).*)'],
}
