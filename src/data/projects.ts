import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    slug: 'gradem',
    image: '/project-portfolio.png',
    nameKey: 'projects.items.gradem.name',
    descriptionKey: 'projects.items.gradem.description',
    problemKey: 'projects.items.gradem.problem',
    solutionKey: 'projects.items.gradem.solution',
    roleKey: 'projects.items.gradem.role',
    statusKey: 'projects.status.academic',
    technologies: ['React', 'Laravel', 'PHP', 'SQL', 'JavaScript', 'GitHub'],
  },
  {
    slug: 'wikipedia-android',
    image: '/project-ai-lab.png',
    nameKey: 'projects.items.wikipedia.name',
    descriptionKey: 'projects.items.wikipedia.description',
    problemKey: 'projects.items.wikipedia.problem',
    solutionKey: 'projects.items.wikipedia.solution',
    roleKey: 'projects.items.wikipedia.role',
    statusKey: 'projects.status.completed',
    technologies: ['Kotlin', 'Android', 'REST API', 'Services'],
  },
]
