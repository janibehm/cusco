import {PrinciplesListBlock} from 'company-website'

const block = {
  _key: 'principles',
  _type: 'principlesList',
  eyebrow: '─── How we work ───',
  heading: 'Four principles',
  headingEmphasis: 'we build on.',
  principles: [
    {_key: 'p1', number: '01', title: 'Purpose first', description: 'Every design decision serves the user and supports your business goals.'},
    {_key: 'p2', number: '02', title: 'Clear hierarchy', description: 'A clear structure directs attention to what matters and makes content easy to absorb.'},
    {_key: 'p3', number: '03', title: 'One team', description: 'Design and development under one roof, from the first sketch to launch.'},
    {_key: 'p4', number: '04', title: 'Built to last', description: 'Performance and maintainability that match the standard of top-tier brand websites.'},
  ],
}

export const Default = () => <PrinciplesListBlock block={block as any} />
