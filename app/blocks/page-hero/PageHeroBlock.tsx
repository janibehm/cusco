"use client"

import {useEffect, useRef} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type PageHeroProps = {
  block: ExtractPageBuilderType<'pageHero'>
}

function FloatingShapes({containerRef}: {containerRef: React.RefObject<HTMLDivElement | null>}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current

    if (!canvas || !container) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = canvas.getContext('2d')

    if (!context) {
      return
    }

    let frameId = 0
    let setupFrameId = 0

    const init = () => {
      const width = container.offsetWidth || 1200
      const height = container.offsetHeight || 320

      canvas.width = width
      canvas.height = height

      const count = 16
      const size = 18
      const klein = '#002FA7'
      const black = '#000000'
      const maxSpeed = reducedMotion ? 0 : 0.55

      const shapes = Array.from({length: count}, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * maxSpeed,
        vy: (Math.random() - 0.5) * maxSpeed,
        type: index % 2 === 0 ? 'circle' : 'square',
        color: index % 2 === 0 ? klein : black,
        alpha: 1,
      }))

      const getZones = () => [
        {x: width * 0.03, y: height * 0.08, w: width * 0.58, h: height * 0.84},
        {x: width * 0.63, y: height * 0.62, w: width * 0.34, h: height * 0.32},
      ]

      const draw = () => {
        context.clearRect(0, 0, width, height)

        if (!reducedMotion) {
          const zones = getZones()

          shapes.forEach((shape) => {
            shape.x += shape.vx
            shape.y += shape.vy

            if (shape.x < -size) shape.x = width + size
            if (shape.x > width + size) shape.x = -size
            if (shape.y < -size) shape.y = height + size
            if (shape.y > height + size) shape.y = -size

            zones.forEach((zone) => {
              const nearestX = Math.max(zone.x, Math.min(shape.x, zone.x + zone.w))
              const nearestY = Math.max(zone.y, Math.min(shape.y, zone.y + zone.h))
              const dx = shape.x - nearestX
              const dy = shape.y - nearestY
              const distance = Math.sqrt(dx * dx + dy * dy)

              const inside =
                shape.x > zone.x &&
                shape.x < zone.x + zone.w &&
                shape.y > zone.y &&
                shape.y < zone.y + zone.h

              if (inside) {
                const toLeft = shape.x - zone.x
                const toRight = zone.x + zone.w - shape.x
                const toTop = shape.y - zone.y
                const toBottom = zone.y + zone.h - shape.y
                const minDistance = Math.min(toLeft, toRight, toTop, toBottom)

                if (minDistance === toLeft) {
                  shape.x = zone.x - size
                  shape.vx = -Math.abs(shape.vx)
                } else if (minDistance === toRight) {
                  shape.x = zone.x + zone.w + size
                  shape.vx = Math.abs(shape.vx)
                } else if (minDistance === toTop) {
                  shape.y = zone.y - size
                  shape.vy = -Math.abs(shape.vy)
                } else {
                  shape.y = zone.y + zone.h + size
                  shape.vy = Math.abs(shape.vy)
                }

                return
              }

              const threshold = 36

              if (distance < threshold && distance > 0.5) {
                const force = ((threshold - distance) / threshold) ** 2 * 0.18
                shape.vx += (dx / distance) * force
                shape.vy += (dy / distance) * force

                const nextSpeed = Math.sqrt(shape.vx * shape.vx + shape.vy * shape.vy)
                if (nextSpeed > maxSpeed * 1.5) {
                  shape.vx = (shape.vx / nextSpeed) * maxSpeed * 1.5
                  shape.vy = (shape.vy / nextSpeed) * maxSpeed * 1.5
                }
              }
            })

            const currentSpeed = Math.sqrt(shape.vx * shape.vx + shape.vy * shape.vy)

            if (currentSpeed > maxSpeed) {
              shape.vx = (shape.vx / currentSpeed) * maxSpeed
              shape.vy = (shape.vy / currentSpeed) * maxSpeed
            }

            if (currentSpeed < 0.15) {
              shape.vx += (Math.random() - 0.5) * 0.1
              shape.vy += (Math.random() - 0.5) * 0.1
            }
          })

          for (let index = 0; index < shapes.length; index += 1) {
            for (let nestedIndex = index + 1; nestedIndex < shapes.length; nestedIndex += 1) {
              const first = shapes[index]
              const second = shapes[nestedIndex]
              const dx = second.x - first.x
              const dy = second.y - first.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              const repelDistance = 72

              if (distance < repelDistance && distance > 0) {
                const factor = 1 - distance / repelDistance
                context.beginPath()
                context.strokeStyle = `rgba(0,0,0,${factor * 0.08})`
                context.lineWidth = 0.8
                context.moveTo(first.x, first.y)
                context.lineTo(second.x, second.y)
                context.stroke()

                const force = factor * 0.006
                const normalX = dx / distance
                const normalY = dy / distance

                first.vx -= normalX * force
                first.vy -= normalY * force
                second.vx += normalX * force
                second.vy += normalY * force
              }
            }
          }
        }

        shapes.forEach((shape) => {
          context.globalAlpha = shape.alpha
          context.fillStyle = shape.color

          if (shape.type === 'circle') {
            context.beginPath()
            context.arc(shape.x, shape.y, size / 2, 0, Math.PI * 2)
            context.fill()
          } else {
            context.fillRect(shape.x - size / 2, shape.y - size / 2, size, size)
          }
        })

        context.globalAlpha = 1

        if (!reducedMotion) {
          frameId = window.requestAnimationFrame(draw)
        }
      }

      draw()
    }

    setupFrameId = window.requestAnimationFrame(init)

    return () => {
      window.cancelAnimationFrame(setupFrameId)
      window.cancelAnimationFrame(frameId)
    }
  }, [containerRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}

export default function PageHeroBlock({block}: PageHeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const hasVideo = Boolean(block.video?.asset?.url)
  const shouldAnimate = block.enableAnimation !== false && !hasVideo

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-120px)] flex-col overflow-hidden pt-24 md:pt-[140px] pb-10 md:pb-[60px]"
    >
      {hasVideo && (
        <>
          <video
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            src={block.video!.asset!.url}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 -z-10 bg-white/55" />
        </>
      )}
      {shouldAnimate && <FloatingShapes containerRef={heroRef} />}

      <BlockContainer className="flex flex-1 flex-col justify-end">
        {block.eyebrow && (
          <div className="relative z-[1] mb-7 text-center font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
            {block.eyebrow}
          </div>
        )}
        <div className="relative z-[1] flex flex-col items-center text-center">
          <h1 className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]">
            {block.heading}
            {block.headingEmphasis && (
              <>
                <br />
                <em className="italic font-normal">{block.headingEmphasis}</em>
              </>
            )}
          </h1>
          {block.body && (
            <p className="mt-8 max-w-[460px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]">
              {block.body}
            </p>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
