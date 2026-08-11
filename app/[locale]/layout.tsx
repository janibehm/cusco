import '../globals.css'

import {Analytics} from '@vercel/analytics/next'
import {SpeedInsights} from '@vercel/speed-insights/next'
import type {Metadata} from 'next'
import {Geist, Geist_Mono} from 'next/font/google'
import {draftMode} from 'next/headers'
import {notFound} from 'next/navigation'
import {toPlainText} from 'next-sanity'
import {VisualEditing} from 'next-sanity/visual-editing'
import {NextIntlClientProvider, hasLocale} from 'next-intl'
import {setRequestLocale} from 'next-intl/server'
import {Toaster} from 'sonner'

import DraftModeToast from '@/app/components/DraftModeToast'
import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import * as demo from '@/sanity/lib/demo'
import {SanityLive} from '@/sanity/lib/live'
import {client} from '@/sanity/lib/client'
import {settingsQuery} from '@/sanity/lib/queries'
import {resolveOpenGraphImage} from '@/sanity/lib/utils'
import {siteBaseUrl} from '@/app/seo'
import {handleError} from '@/app/client-utils'
import {routing} from '@/i18n/routing'

// Re-generate pages at most every 60s (ISR) so published Sanity content — incl.
// the plain client.fetch calls for settings/metadata — refreshes automatically
// without a redeploy. sanityFetch content is handled by defineLive's fetchOptions.
export const revalidate = 60

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}))
}

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(settingsQuery)
  const title = settings?.title || demo.title
  const description = settings?.description || demo.description
  const plainDescription = Array.isArray(description) ? toPlainText(description) : description

  const ogImage = resolveOpenGraphImage(settings?.ogImage)
  let metadataBase: URL | undefined = undefined
  try {
    const url = siteBaseUrl || settings?.ogImage?.metadataBase
    metadataBase = url ? new URL(url) : undefined
  } catch {
    // ignore
  }
  return {
    metadataBase,
    title: {
      template: `%s | ${title}`,
      default: title,
    },
    description: plainDescription,
    openGraph: {
      images: ogImage ? [ogImage] : [],
    },
  }
}

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
})
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  // Enable static rendering for this locale.
  setRequestLocale(locale)

  const {isEnabled: isDraftMode} = await draftMode()

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-white text-ink font-sans antialiased">
        <NextIntlClientProvider>
          {/* The <Toaster> component is responsible for rendering toast notifications used in /app/client-utils.ts and /app/components/DraftModeToast.tsx */}
          <Toaster />
          <section className="min-h-screen">
            {isDraftMode && (
              <>
                <DraftModeToast />
                {/*  Enable Visual Editing, only to be rendered when Draft Mode is enabled */}
                <VisualEditing />
              </>
            )}
            {/* <SanityLive> keeps sanityFetch content live and, on publish,
                revalidates the statically-cached public pages — so it must run in
                production, not only in Draft Mode. Requires cusco.fi + www to be
                added to the Sanity project's CORS origins. */}
            <SanityLive onError={handleError} />
            <Header />
            <main className="relative z-0">{children}</main>
            <Footer />
          </section>
          <SpeedInsights />
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
