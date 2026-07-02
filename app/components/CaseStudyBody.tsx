import {
  PortableText as PortableTextReact,
  type PortableTextBlock,
  type PortableTextComponents,
} from 'next-sanity'

import ResolvedLink from '@/app/components/ResolvedLink'
import {DereferencedLink} from '@/sanity/lib/types'

// Typography for case-study rich text. Colors are inherited from the parent
// section (ink on light sections, white on the blue "sales" section), so the
// same renderer works on both backgrounds.
const components: PortableTextComponents = {
  block: {
    normal: ({children}) => (
      <p className="mb-6 max-w-[760px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] last:mb-0">
        {children}
      </p>
    ),
    h2: ({children}) => (
      <h2 className="mb-6 mt-12 max-w-[820px] font-semibold text-[clamp(32px,4vw,56px)] leading-[1.02] tracking-[-0.03em] first:mt-0">
        {children}
      </h2>
    ),
    h3: ({children}) => (
      <h3 className="mb-4 mt-10 font-medium text-[clamp(20px,1.7vw,26px)] tracking-[-0.02em] first:mt-0">
        {children}
      </h3>
    ),
    h4: ({children}) => (
      <h4 className="mb-3 mt-8 font-medium text-[clamp(18px,1.4vw,22px)] tracking-[-0.015em] first:mt-0">
        {children}
      </h4>
    ),
    blockquote: ({children}) => (
      <blockquote className="my-8 max-w-[760px] border-l-2 border-klein pl-6 text-[clamp(20px,2vw,28px)] font-medium leading-[1.3] tracking-[-0.02em]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => (
      <ul className="mb-6 max-w-[760px] list-disc space-y-2 pl-5 text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]">
        {children}
      </ul>
    ),
    number: ({children}) => (
      <ol className="mb-6 max-w-[760px] list-decimal space-y-2 pl-5 text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({children}) => <li className="pl-1">{children}</li>,
    number: ({children}) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({children}) => <strong className="font-semibold">{children}</strong>,
    em: ({children}) => <em className="italic">{children}</em>,
    link: ({children, value}) => {
      const link = value as DereferencedLink
      return (
        <ResolvedLink link={link} className="underline underline-offset-4 transition hover:opacity-70">
          {children}
        </ResolvedLink>
      )
    },
  },
}

export default function CaseStudyBody({
  value,
  className = '',
}: {
  value?: PortableTextBlock[] | null
  className?: string
}) {
  if (!value || value.length === 0) return null
  return (
    <div className={className}>
      <PortableTextReact value={value} components={components} />
    </div>
  )
}
