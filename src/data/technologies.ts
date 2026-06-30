import type { TechnologyCategory } from '../types/portfolio'

export const technologyCategories: TechnologyCategory[] = [
  {
    icon: 'layers3',
    labelKey: 'technologies.categories.frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    icon: 'terminalSquare',
    labelKey: 'technologies.categories.backend',
    items: ['Laravel', 'PHP', 'REST APIs'],
  },
  {
    icon: 'database',
    labelKey: 'technologies.categories.database',
    items: ['SQL', 'MySQL'],
  },
  {
    icon: 'code2',
    labelKey: 'technologies.categories.languages',
    items: ['JavaScript', 'TypeScript', 'PHP', 'Java', 'Python', 'Kotlin', 'C++'],
  },
  {
    icon: 'gitBranch',
    labelKey: 'technologies.categories.tools',
    items: ['Git', 'GitHub', 'Azure DevOps', 'Microsoft Planner', 'Visual Studio Code'],
  },
  {
    icon: 'workflow',
    labelKey: 'technologies.categories.methodologies',
    items: ['Scrum', 'Desarrollo Agil'],
  },
]
