'use client'

import {useEffect, useState} from 'react'

import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type Member = NonNullable<ExtractPageBuilderType<'teamGrid'>['members']>[number]

/**
 * Renders the team members on the right column — a small portrait with the
 * name and profession on top, and any info text below. The order is shuffled
 * once per visit so the person shown first varies; the initial render keeps
 * the server order (so hydration matches) and the shuffle runs after mount.
 */
export default function TeamMembers({members}: {members: Member[]}) {
  const [order, setOrder] = useState(members)

  useEffect(() => {
    setOrder((prev) => {
      const arr = [...prev]
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      }
      return arr
    })
  }, [])

  return (
    <div className="flex flex-col gap-10">
      {order.map((member) => (
        <div key={member._key}>
          <div className="flex items-center gap-4">
            <div
              className={`relative h-[96px] w-[96px] shrink-0 overflow-hidden rounded-full ${
                member.featured ? 'bg-klein' : 'bg-[#0d0d0d]'
              }`}
            >
              {member.image?.asset ? (
                <SanityImage
                  id={member.image.asset._ref}
                  alt={member.image.alt || member.name || ''}
                  mode="cover"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0 1px, transparent 1px 10px)',
                  }}
                />
              )}
            </div>
            <div>
              <div className="text-[18px] font-medium tracking-[-0.02em] text-ink">{member.name}</div>
              {member.role && (
                <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
                  {member.role}
                </div>
              )}
            </div>
          </div>
          {(member.bio || member.since) && (
            <div className="mt-4 max-w-[290px] space-y-3 text-[15px] leading-[1.55] text-muted">
              {member.bio && <p className="whitespace-pre-line">{member.bio}</p>}
              {member.since && (
                <p className="font-mono text-[11px] uppercase tracking-[0.04em]">{member.since}</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
