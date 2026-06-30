import type { TechnologyCategory } from '../types/portfolio'

export const skillCategories: TechnologyCategory[] = [
  {
    icon: 'terminalSquare',
    labelKey: 'skills.categories.technical',
    items: [
      'Desarrollo Full Stack',
      'Desarrollo Frontend',
      'Desarrollo Web',
      'Desarrollo Movil',
      'Arquitectura de Software',
      'Diseno de Interfaces',
      'Integracion de APIs',
      'Desarrollo con IA',
      'Analisis de Requerimientos',
    ],
  },
  {
    icon: 'userRound',
    labelKey: 'skills.categories.soft',
    items: [
      'Adaptabilidad',
      'Aprendizaje rapido',
      'Resolucion de problemas',
      'Trabajo en equipo',
      'Gestion de proyectos',
      'Comunicacion efectiva',
      'Atencion al detalle',
      'Pensamiento analitico',
    ],
  },
]
