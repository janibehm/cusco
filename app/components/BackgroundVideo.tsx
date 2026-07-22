'use client'

import {useEffect, useRef, useState} from 'react'

// Solid-white 16:9 poster shown when a video can't autoplay (e.g. iOS Low
// Power Mode), so the area is white rather than a black frame.
const WHITE_POSTER =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='9'%3E%3Crect%20width='16'%20height='9'%20fill='%23ffffff'/%3E%3C/svg%3E"

type BackgroundVideoProps = {
  src: string
  className?: string
  poster?: string
}

/**
 * Decorative, muted, looping background video. React doesn't reliably set the
 * `muted` property before autoplay is evaluated, so we force it and start
 * playback imperatively; if autoplay is still blocked (Low Power Mode) it
 * starts on the first user interaction. The iOS play-button overlay is hidden
 * via CSS (see globals.css).
 */
export default function BackgroundVideo({src, className, poster}: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  // Keep the video (and therefore the iOS play-button overlay) invisible until
  // it actually starts playing; the white background shows in the meantime.
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const play = () => {
      const video = ref.current
      if (!video) return
      video.muted = true
      video.play().catch(() => {})
    }
    play()
    const onInteract = () => {
      play()
      window.removeEventListener('pointerdown', onInteract)
      window.removeEventListener('touchstart', onInteract)
      window.removeEventListener('scroll', onInteract)
    }
    window.addEventListener('pointerdown', onInteract, {passive: true})
    window.addEventListener('touchstart', onInteract, {passive: true})
    window.addEventListener('scroll', onInteract, {passive: true})
    return () => {
      window.removeEventListener('pointerdown', onInteract)
      window.removeEventListener('touchstart', onInteract)
      window.removeEventListener('scroll', onInteract)
    }
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      style={{opacity: playing ? 1 : 0, transition: 'opacity 0.5s ease'}}
      src={src}
      poster={poster ?? WHITE_POSTER}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onPlaying={() => setPlaying(true)}
    />
  )
}
