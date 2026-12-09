import {TechStackBlock} from 'company-website'
import techStack from './fixtures/techStack.json'

export const Default = () => <TechStackBlock block={techStack as any} />

// Without icons, each tile falls back to a square/circle shape; `highlighted` makes it Klein blue.
export const ShapeFallbacks = () => (
  <TechStackBlock
    block={{
      ...techStack,
      technologies: techStack.technologies.map((t: any, i: number) => ({...t, icon: undefined, highlighted: i === 0})),
    } as any}
  />
)
