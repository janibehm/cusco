'use client'

import {useEffect, useState} from 'react'

/** Current wall-clock time in Helsinki (HH:MM:SS), independent of the viewer. */
function helsinkiTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Helsinki',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date())
}

/**
 * Live digital Helsinki time — just the ticking time, no clock face. The time
 * is read only after mount so server and client first render match (avoids a
 * hydration mismatch).
 */
export default function HelsinkiTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(helsinkiTime())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="font-mono text-[15px] leading-[1.55] text-white/70">
      <div>HELSINKI</div>
      <div className="tabular-nums">{time ?? '--:--:--'}</div>
    </div>
  )
}
