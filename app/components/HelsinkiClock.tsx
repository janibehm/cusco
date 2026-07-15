'use client'

import {useEffect, useState} from 'react'

/** Live Helsinki time (HH:MM:SS) as an inline span that inherits font styles. */
function helsinkiTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Helsinki',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date())
}

export default function HelsinkiClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(helsinkiTime())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return <span className="tabular-nums">{time ?? '--:--:--'}</span>
}
