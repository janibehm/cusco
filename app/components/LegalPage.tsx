import type {ReactNode} from 'react'

export type LegalSection = {
  heading: string
  /** Kappaleet. Lista renderöidään erikseen `items`-kentästä. */
  body?: string[]
  items?: string[]
}

/**
 * Jaettu ulkoasu juridisille tekstisivuille (tietosuoja, ehdot).
 * Sisältö tulee propseina, jotta kielikohtaiset sivut voivat käyttää samaa
 * asettelua ilman että teksti elää käännöstiedostoissa — juridinen teksti on
 * pitkää ja sitä muokataan kokonaisuutena, ei avain kerrallaan.
 */
export default function LegalPage({
  title,
  updatedLabel,
  updatedAt,
  intro,
  sections,
  footer,
}: {
  title: string
  updatedLabel: string
  updatedAt: string
  intro: string
  sections: LegalSection[]
  footer?: ReactNode
}) {
  return (
    <main className="bg-white text-ink">
      <div className="section-container">
        <div className="mx-auto max-w-[760px] py-20 md:py-28">
          <h1 className="font-semibold text-[clamp(38px,5vw,64px)] leading-[1.02] tracking-[-0.03em]">
            {title}
          </h1>

          <p className="mt-5 font-mono text-[11px] tracking-[0.06em] uppercase text-ink/55">
            {updatedLabel} {updatedAt}
          </p>

          <p className="mt-8 text-[17px] leading-[1.65] text-ink/80">{intro}</p>

          <div className="mt-14 flex flex-col gap-11">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-semibold text-[22px] leading-[1.25] tracking-[-0.015em]">
                  {section.heading}
                </h2>

                {section.body?.map((paragraph) => (
                  <p key={paragraph} className="mt-3.5 text-[16px] leading-[1.7] text-ink/80">
                    {paragraph}
                  </p>
                ))}

                {section.items && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-5 text-[16px] leading-[1.7] text-ink/80 before:absolute before:left-0 before:top-[0.68em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-klein"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {footer && <div className="mt-14 text-[16px] leading-[1.7] text-ink/80">{footer}</div>}
        </div>
      </div>
    </main>
  )
}
