'use client'

import {useEffect, useState, type FormEvent} from 'react'
import {useTranslations} from 'next-intl'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xreoqkpq'

type ContactSectionProps = {
  block: ExtractPageBuilderType<'contactSection'>
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

// Contact items are free-text label/value pairs in Sanity — an address, a phone
// number, an email — so there is no dedicated email field to key off. Detect
// addresses in the text instead. The capture group makes `split` keep the
// matches, so surrounding text and line breaks survive intact.
const EMAIL_SOURCE = String.raw`[\w.+-]+@[\w-]+\.[\w.-]*\w`
const emailSplitPattern = new RegExp(`(${EMAIL_SOURCE})`, 'g')
const emailExactPattern = new RegExp(`^${EMAIL_SOURCE}$`)

function linkifyEmails(value: string) {
  return value.split(emailSplitPattern).map((part, index) =>
    emailExactPattern.test(part) ? (
      <a
        key={index}
        href={`mailto:${part}`}
        className="underline underline-offset-4 decoration-hair transition-colors hover:decoration-current"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

export default function ContactSectionBlock({block}: ContactSectionProps) {
  const t = useTranslations('ContactForm')
  const [status, setStatus] = useState<FormStatus>('idle')

  const closeModal = () => setStatus('idle')

  // Close the success modal with the Escape key.
  useEffect(() => {
    if (status !== 'success') return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setStatus('idle')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [status])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('submitting')
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: {Accept: 'application/json'},
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="pb-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20 border-t border-ink pt-[60px]">
          {/* Left column: contact info (below the form on mobile) */}
          <div className="order-last lg:order-none">
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-8">
                {block.eyebrow}
              </div>
            )}
            {block.contactItems?.map((item) => (
              <div
                key={item._key}
                className="pb-7 mb-7 border-b border-hair"
              >
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  {item.label}
                </div>
                <div
                  className={`text-[22px] font-medium tracking-[-0.02em] whitespace-pre-line ${
                    item.highlighted ? 'text-klein' : 'text-ink'
                  }`}
                >
                  {item.value ? linkifyEmails(item.value) : null}
                </div>
              </div>
            ))}

            {block.socialLinks && block.socialLinks.length > 0 && (
              <div>
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-3.5">
                  SOSIAALINEN
                </div>
                <div className="flex flex-col gap-2">
                  {block.socialLinks.map((social) => (
                    <a
                      key={social._key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base underline underline-offset-4 decoration-hair hover:decoration-ink transition-colors"
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            )}

            {block.availabilityTitle && (
              <div className="mt-12 p-6 bg-paper border border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein mb-3">
                  ● {block.availabilityTitle}
                </div>
                {block.availabilityDescription && (
                  <div className="text-lg font-medium mb-1.5">
                    {block.availabilityDescription}
                  </div>
                )}
                {block.availabilityDetail && (
                  <div className="text-[13px] text-muted">
                    {block.availabilityDetail}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right column: contact form */}
          <div>
            {block.heading && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-8">
                BRIEF
              </div>
            )}
            <form action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmit}>
              <label className="block py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  {t('name')}
                </div>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full border-0 outline-none text-[22px] font-medium tracking-[-0.02em] bg-transparent text-ink placeholder:text-hair"
                  placeholder={t('namePlaceholder')}
                />
              </label>
              <label className="block py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  {t('email')}
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full border-0 outline-none text-[22px] font-medium tracking-[-0.02em] bg-transparent text-ink placeholder:text-hair"
                  placeholder={t('emailPlaceholder')}
                />
              </label>
              <label className="block py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  {t('company')} <span className="normal-case opacity-60">{t('companyOptional')}</span>
                </div>
                <input
                  type="text"
                  name="company"
                  className="w-full border-0 outline-none text-[22px] font-medium tracking-[-0.02em] bg-transparent text-ink placeholder:text-hair"
                  placeholder={t('companyPlaceholder')}
                />
              </label>

              {block.serviceOptions && block.serviceOptions.length > 0 && (
                <div className="py-5 border-b border-hair">
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-3.5">
                    {t('services')}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {block.serviceOptions.map((option) => (
                      <label key={option} className="cursor-pointer">
                        <input type="checkbox" name="services" value={option} className="peer sr-only" />
                        <span className="inline-block px-4 py-2.5 border border-hair rounded-full text-sm text-ink transition-colors peer-checked:border-klein peer-checked:bg-klein peer-checked:text-white">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {block.budgetOptions && block.budgetOptions.length > 0 && (
                <div className="py-5 border-b border-hair">
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-3.5">
                    {t('budget')}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {block.budgetOptions.map((option) => (
                      <label key={option} className="cursor-pointer">
                        <input type="radio" name="budget" value={option} className="peer sr-only" />
                        <span className="inline-block px-4 py-2.5 border border-hair rounded-full text-sm text-ink transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-3.5">
                  {t('message')}
                </div>
                <textarea
                  name="message"
                  rows={5}
                  className="w-full border-0 outline-none resize-y text-lg leading-[1.5] text-ink bg-transparent placeholder:text-hair"
                  placeholder={t('messagePlaceholder')}
                />
              </div>
              <div className="flex justify-between items-center pt-7">
                <div
                  className={`font-mono text-[11.5px] uppercase tracking-[0.04em] ${
                    status === 'error' ? 'text-[#E5685B]' : 'text-muted'
                  }`}
                  aria-live="polite"
                >
                  {status === 'error' ? t('error') : t('note')}
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-3.5 px-[38px] py-[22px] bg-klein border-[1.5px] border-klein rounded-full font-medium text-[17px] tracking-[-0.01em] text-white transition-colors hover:bg-klein/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? t('submitting') : t('send')} <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {status === 'success' && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            onClick={closeModal}
          >
            <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" aria-hidden="true" />
            <div
              className="relative w-full max-w-[420px] rounded-2xl bg-white p-8 text-ink shadow-2xl md:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label={t('close')}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper hover:text-ink"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <div className="text-[clamp(26px,3vw,36px)] font-semibold leading-[1.05] tracking-[-0.025em]">
                {t('successTitle')}
              </div>
              <p className="mt-3 text-[16px] leading-[1.5] text-muted">{t('successBody')}</p>
              <button
                type="button"
                onClick={closeModal}
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-klein px-7 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-klein/90"
              >
                {t('close')}
              </button>
            </div>
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
