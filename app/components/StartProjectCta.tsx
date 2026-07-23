import {useLocale, useTranslations} from 'next-intl'

import {Link} from '@/i18n/navigation'
import {pagePath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'

type StartProjectCtaProps = {
  heading?: string | null
  button?: {
    buttonText?: string | null
    link?: React.ComponentProps<typeof ResolvedLink>['link']
  } | null
}

const buttonClasses =
  'group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-klein bg-klein px-[38px] py-[22px] text-[17px] font-medium text-white tracking-[-0.01em] transition-colors hover:bg-ink hover:border-ink'

/** Closing "start your project" CTA on white, shared by the projects page and case studies. */
export default function StartProjectCta({heading, button}: StartProjectCtaProps) {
  const t = useTranslations('ProjectsShowcase')
  const locale = useLocale() as Locale

  return (
    <section className="mt-[clamp(72px,10vh,120px)] pb-[clamp(80px,11vh,140px)]">
      <BlockContainer>
        <div className="border-t border-ink pt-[clamp(48px,7vh,72px)]">
          <div className="flex flex-col items-center text-center">
            <h2 className="max-w-[640px] font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
              {heading || t('ctaHeading')}
            </h2>
            <div className="mt-9">
              {button?.buttonText ? (
                <ResolvedLink
                  link={button.link ?? undefined}
                  fallback={pagePath('contact', locale)}
                  className={buttonClasses}
                >
                  {button.buttonText}
                  <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </ResolvedLink>
              ) : (
                <Link href={pagePath('contact', locale)} className={buttonClasses}>
                  {t('startProject')}
                  <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}
