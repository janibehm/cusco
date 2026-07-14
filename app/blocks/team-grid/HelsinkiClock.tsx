'use client'

import {useEffect, useState} from 'react'

/** Current wall-clock time in Helsinki, independent of the viewer's timezone. */
function helsinkiNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Helsinki',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? '0')
  return {h: get('hour'), m: get('minute'), s: get('second')}
}

/**
 * Live analog clock showing the local time in Helsinki, ticking every second.
 * The time is only read after mount so server and client first render match
 * (hands start at 12:00), avoiding a hydration mismatch.
 */
export default function HelsinkiClock() {
  const [t, setT] = useState<{h: number; m: number; s: number} | null>(null)

  useEffect(() => {
    const tick = () => setT(helsinkiNow())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const hourAngle = t ? ((t.h % 12) + t.m / 60) * 30 : 0
  const minAngle = t ? (t.m + t.s / 60) * 6 : 0
  const secAngle = t ? t.s * 6 : 0
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div>
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Helsinki</div>
      <svg viewBox="0 0 100 100" className="h-[80px] w-[80px]" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="none" strokeWidth="1" stroke="currentColor" className="text-hair" />
        {Array.from({length: 12}).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180
          const r1 = i % 3 === 0 ? 39 : 43
          return (
            <line
              key={i}
              x1={50 + Math.sin(a) * r1}
              y1={50 - Math.cos(a) * r1}
              x2={50 + Math.sin(a) * 47}
              y2={50 - Math.cos(a) * 47}
              stroke="currentColor"
              strokeWidth={i % 3 === 0 ? 1.6 : 0.75}
              strokeLinecap="round"
              className="text-hair"
            />
          )
        })}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="30"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="text-ink transition-transform duration-500 ease-out"
          transform={`rotate(${hourAngle} 50 50)`}
        />
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="text-ink transition-transform duration-500 ease-out"
          transform={`rotate(${minAngle} 50 50)`}
        />
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="16"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          className="text-klein"
          transform={`rotate(${secAngle} 50 50)`}
        />
        <circle cx="50" cy="50" r="2.2" fill="currentColor" className="text-ink" />
      </svg>
      <div className="mt-3 font-mono text-[13px] tabular-nums text-muted">
        {t ? `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}` : '--:--:--'}
      </div>
    </div>
  )
}
