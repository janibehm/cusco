'use client'

import {useState} from 'react'
import SanityImage from '@/app/components/SanityImage'

type SitePreviewProps = {
  url?: string
  host?: string
  videoUrl?: string
  imageId?: string
  imageAlt?: string
  name?: string
  interactive?: boolean
  ratio?: string
  /** Show the browser-mockup chrome (border + top bar). */
  frame?: boolean
}

export default function SitePreview({
  url,
  host,
  videoUrl,
  imageId,
  imageAlt,
  name,
  interactive = false,
  ratio = '16 / 10',
  frame = true,
}: SitePreviewProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  // Video replaces the live iframe on non-interactive previews (home + projektit);
  // interactive previews (case study hero) always use the live iframe.
  const useVideo = Boolean(videoUrl) && !interactive
  const showVideo = useVideo && !failed
  const showIframe = !useVideo && Boolean(url) && !failed
  const showImage = !useVideo && !url && Boolean(imageId)
  const hasLoadingMedia = useVideo || (!useVideo && Boolean(url))
  const showPlaceholder = (hasLoadingMedia && failed) || (!hasLoadingMedia && !imageId)

  return (
    <div className={`flex flex-col overflow-hidden ${frame ? 'border border-hair bg-white' : ''}`}>
      {frame && (
        <div className="flex items-center gap-2 border-b border-hair bg-paper px-3.5 py-2.5">
          <span className="inline-flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{background: '#E5685B'}} />
            <span className="h-2.5 w-2.5 rounded-full" style={{background: '#E6B23C'}} />
            <span className="h-2.5 w-2.5 rounded-full" style={{background: '#5BB85B'}} />
          </span>
        </div>
      )}

      <div className="relative w-full overflow-hidden bg-paper" style={{aspectRatio: ratio}}>
        {showVideo && (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {showIframe && (
          <iframe
            src={url}
            title={host || name || ''}
            loading="lazy"
            scrolling={interactive ? 'auto' : 'no'}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={
              interactive
                ? 'absolute left-0 top-0 h-full w-full border-0 bg-white'
                : 'absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-white'
            }
            style={{pointerEvents: interactive ? 'auto' : 'none'}}
          />
        )}

        {showImage && imageId && (
          <SanityImage
            id={imageId}
            alt={imageAlt || name || ''}
            mode="cover"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {showPlaceholder && (
          <div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 14px)',
            }}
          >
            <span>{`▸ ${name?.toUpperCase() ?? ''}`}</span>
          </div>
        )}
      </div>
    </div>
  )
}
