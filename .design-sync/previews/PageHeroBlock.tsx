import {PageHeroBlock} from 'company-website'

const block = {
  _key: 'pageHero',
  _type: 'pageHero',
  eyebrow: '─── Projects ───',
  heading: 'Selected',
  headingEmphasis: 'work.',
  body: 'Brand websites and digital experiences we have designed and built from idea to launch.',
  enableAnimation: false,
  video: null,
}

export const Default = () => <PageHeroBlock block={block as any} />

export const HeadingOnly = () => (
  <PageHeroBlock block={{...block, eyebrow: undefined, body: undefined} as any} />
)

export const WithFloatingShapes = () => <PageHeroBlock block={{...block, enableAnimation: true} as any} />
