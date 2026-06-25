'use client'

import {useEffect, useRef, useState} from 'react'

const STEP = 55 // ms per word
const MUTED = 'rgba(255,255,255,0.32)'
const FULL = '#ffffff'

/**
 * Manifesto quote that fills word-by-word from muted to full white when it
 * scrolls into view (matching the Lumina About-hero effect). SSR/no-JS renders
 * full white; reduced-motion fills instantly without the cascade.
 */
export function AnimatedQuote({text, className}: {text: string; className?: string}) {
  const ref = useRef<HTMLDivElement | null>(null)
  // `armed` mutes the words once JS confirms it can animate (avoids a muted,
  // low-contrast flash with no JS); `inView` fires the fill.
  const [armed, setArmed] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Defer the initial mute out of the effect body (no synchronous setState).
    const raf = requestAnimationFrame(() => setArmed(true))
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      {threshold: 0.25},
    )
    observer.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  const muted = armed && !inView
  // Split on whitespace, keeping the gaps so spacing/wrapping is preserved.
  const tokens = text.split(/(\s+)/)
  let wordIndex = 0

  return (
    <div ref={ref} className={className}>
      {tokens.map((token, i) => {
        if (token === '' || /^\s+$/.test(token)) return token
        const delay = wordIndex++ * STEP
        return (
          <span
            key={i}
            className="manifesto-word"
            style={{color: muted ? MUTED : FULL, transitionDelay: `${delay}ms`}}
          >
            {token}
          </span>
        )
      })}
    </div>
  )
}
