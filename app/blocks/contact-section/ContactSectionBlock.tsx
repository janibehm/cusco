'use client'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ContactSectionProps = {
  block: ExtractPageBuilderType<'contactSection'>
}

export default function ContactSectionBlock({block}: ContactSectionProps) {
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
                  {item.value}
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

            {block.person?.name && (
              <div className="mt-12 border-t border-hair pt-8">
                <div className="flex items-center gap-4">
                  {block.person.image?.asset && (
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full bg-[#0d0d0d]">
                      <SanityImage
                        id={block.person.image.asset._ref}
                        alt={block.person.image.alt || block.person.name || ''}
                        mode="cover"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <div className="text-[18px] font-medium tracking-[-0.02em] text-ink">
                      {block.person.name}
                    </div>
                    {block.person.role && (
                      <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
                        {block.person.role}
                      </div>
                    )}
                  </div>
                </div>
                {block.person.bio && (
                  <p className="mt-4 max-w-[340px] text-[15px] leading-[1.55] text-muted">
                    {block.person.bio}
                  </p>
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
            <form action="/api/contact" method="POST">
              <label className="block py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  Nimi
                </div>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full border-0 outline-none text-[22px] font-medium tracking-[-0.02em] bg-transparent text-ink placeholder:text-hair"
                  placeholder="Maija Mäkinen"
                />
              </label>
              <label className="block py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  Sähköposti
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full border-0 outline-none text-[22px] font-medium tracking-[-0.02em] bg-transparent text-ink placeholder:text-hair"
                  placeholder="maija@yritys.fi"
                />
              </label>
              <label className="block py-5 border-b border-hair">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  Yritys <span className="normal-case opacity-60">(optional)</span>
                </div>
                <input
                  type="text"
                  name="company"
                  className="w-full border-0 outline-none text-[22px] font-medium tracking-[-0.02em] bg-transparent text-ink placeholder:text-hair"
                  placeholder="Yritys Oy"
                />
              </label>

              {block.serviceOptions && block.serviceOptions.length > 0 && (
                <div className="py-5 border-b border-hair">
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-3.5">
                    PALVELUT (valitse useita)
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
                    BUDJETTI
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
                  VIESTI
                </div>
                <textarea
                  name="message"
                  rows={5}
                  className="w-full border-0 outline-none resize-y text-lg leading-[1.5] text-ink bg-transparent placeholder:text-hair"
                  placeholder="Mistä on kyse? Linkkejä, ajatuksia, aikataulua…"
                />
              </div>
              <div className="flex justify-between items-center pt-7">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                  VASTAAMME &lt;24H · GDPR
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3.5 px-[38px] py-[22px] bg-klein border-[1.5px] border-klein rounded-full font-medium text-[17px] tracking-[-0.01em] text-white transition-colors hover:bg-klein/90"
                >
                  Lähetä viesti <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}
