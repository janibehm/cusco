import createMiddleware from 'next-intl/middleware'
import {NextResponse, type NextRequest} from 'next/server'

import {routing} from './i18n/routing'

const intlMiddleware = createMiddleware(routing)

export default function middleware(request: NextRequest) {
  const {pathname} = request.nextUrl

  // Finnish case studies are shown at /projektit/<slug> but served by the
  // /projects/[slug] route. Rewrite to the internal fi-locale path (the
  // browser URL stays /projektit/<slug>).
  const localized = pathname.match(/^\/projektit\/([^/]+)\/?$/)
  if (localized) {
    const url = request.nextUrl.clone()
    url.pathname = `/fi/projects/${localized[1]}`
    return NextResponse.rewrite(url)
  }

  // Permanently redirect old Finnish /projects/<slug> URLs to /projektit/<slug>.
  // (English case studies live under /en/projects/<slug>, which is untouched.)
  const legacy = pathname.match(/^\/projects\/([^/]+)\/?$/)
  if (legacy) {
    const url = request.nextUrl.clone()
    url.pathname = `/projektit/${legacy[1]}`
    return NextResponse.redirect(url, 308)
  }

  return intlMiddleware(request)
}

export const config = {
  // Run on every path except API routes, the embedded Studio, Next internals,
  // and files with an extension (static assets, sitemap, robots, etc.).
  matcher: ['/((?!api|studio|_next|_vercel|.*\\..*).*)'],
}
