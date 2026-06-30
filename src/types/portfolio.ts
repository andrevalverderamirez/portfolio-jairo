export type TranslationKey = string

export type SectionId =
  | 'home'
  | 'about'
  | 'now'
  | 'technologies'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'education'
  | 'interests'
  | 'contact'

export type IconName =
  | 'arrowDown'
  | 'award'
  | 'bookOpen'
  | 'bot'
  | 'briefcase'
  | 'calendar'
  | 'checkCircle'
  | 'code2'
  | 'coffee'
  | 'database'
  | 'download'
  | 'externalLink'
  | 'figma'
  | 'gamepad2'
  | 'github'
  | 'gitBranch'
  | 'globe2'
  | 'graduationCap'
  | 'layers3'
  | 'linkedin'
  | 'mail'
  | 'mapPin'
  | 'messageSquare'
  | 'moon'
  | 'music'
  | 'phone'
  | 'rocket'
  | 'send'
  | 'sparkles'
  | 'sun'
  | 'terminalSquare'
  | 'userRound'
  | 'workflow'

export interface NavigationItem {
  id: SectionId
  labelKey: TranslationKey
}

export interface SocialLink {
  label: string
  href: string
  icon: IconName
}

export interface Profile {
  name: string
  roleKey: TranslationKey
  locationKey: TranslationKey
  email: string
  phone: string
  cvUrl: string
  photoUrl: string
  initials: string
  availabilityKey: TranslationKey
}

export interface StatItem {
  value: string
  labelKey: TranslationKey
}

export interface CurrentStatusItem {
  icon: IconName
  labelKey: TranslationKey
  descriptionKey: TranslationKey
}

export interface TechnologyCategory {
  icon: IconName
  labelKey: TranslationKey
  items: string[]
}

export interface TimelineItem {
  periodKey: TranslationKey
  titleKey: TranslationKey
  institutionKey: TranslationKey
  descriptionKey: TranslationKey
}

export interface Project {
  slug: string
  image: string
  nameKey: TranslationKey
  descriptionKey: TranslationKey
  problemKey: TranslationKey
  solutionKey: TranslationKey
  roleKey: TranslationKey
  statusKey: TranslationKey
  technologies: string[]
  repositoryUrl?: string
  demoUrl?: string
}

export interface Certification {
  issuerKey: TranslationKey
  titleKey: TranslationKey
  dateKey: TranslationKey
  descriptionKey: TranslationKey
}

export interface Interest {
  icon: IconName
  labelKey: TranslationKey
  descriptionKey: TranslationKey
}
