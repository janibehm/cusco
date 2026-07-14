'use client'

import {useEffect, useState} from 'react'

import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type Member = NonNullable<ExtractPageBuilderType<'teamGrid'>['members']>[number]

/**
 * Renders the team member cards, shuffling their order once per visit so the
 * person shown first varies. The initial render keeps the server order (so
 * hydration matches); the shuffle runs in an effect after mount.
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
    <>
      {order.map((member, i) => (
        <div
          key={member._key}
          className="p-8 md:px-8 md:py-10 border-b md:border-b-0 md:border-r border-hair"
        >
          <div
            className={`relative aspect-[4/5] w-full overflow-hidden mb-6 ${
              member.featured ? 'bg-klein' : 'bg-[#0d0d0d]'
            }`}
          >
            {member.image?.asset ? (
              <SanityImage
                id={member.image.asset._ref}
                alt={member.image.alt || member.name || ''}
                mode="cover"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 16px)',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-white/50 font-mono text-[11px] tracking-[0.12em]">
                  [ PORTRAIT ]
                </div>
              </>
            )}
            <div className="absolute top-3.5 left-3.5 text-white/85 font-mono text-[10px] tracking-[0.12em]">
              {String(i + 1).padStart(2, '0')}
            </div>
          </div>
          <div className="text-[22px] font-medium tracking-[-0.02em] mb-1.5">{member.name}</div>
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2.5">
            {member.role}
          </div>
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
            {member.since}
          </div>
        </div>
      ))}
    </>
  )
}
