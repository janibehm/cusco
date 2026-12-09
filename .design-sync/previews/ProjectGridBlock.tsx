import {ProjectGridBlock} from 'company-website'
import projectGrid from './fixtures/projectGrid.json'

// Rows alternate image side; each row shows a live site preview (video or image).
export const Default = () => <ProjectGridBlock block={projectGrid as any} />

export const SingleProject = () => (
  <ProjectGridBlock block={{...projectGrid, projects: projectGrid.projects.slice(0, 1)} as any} />
)
