import type { Certification, TimelineItem } from '../types/portfolio'

export const experience: TimelineItem[] = [
  {
    periodKey: 'experience.items.gradem.period',
    titleKey: 'experience.items.gradem.title',
    institutionKey: 'experience.items.gradem.institution',
    descriptionKey: 'experience.items.gradem.description',
  },
]

export const education: TimelineItem[] = [
  {
    periodKey: 'education.items.una.period',
    titleKey: 'education.items.una.title',
    institutionKey: 'education.items.una.institution',
    descriptionKey: 'education.items.una.description',
  },
  {
    periodKey: 'education.items.ctp.period',
    titleKey: 'education.items.ctp.title',
    institutionKey: 'education.items.ctp.institution',
    descriptionKey: 'education.items.ctp.description',
  },
]

export const certifications: Certification[] = [
  {
    issuerKey: 'certifications.items.scrum.issuer',
    titleKey: 'certifications.items.scrum.title',
    dateKey: 'certifications.items.scrum.date',
    descriptionKey: 'certifications.items.scrum.description',
  },
  {
    issuerKey: 'certifications.items.cisco.issuer',
    titleKey: 'certifications.items.cisco.title',
    dateKey: 'certifications.items.cisco.date',
    descriptionKey: 'certifications.items.cisco.description',
  },
  {
    issuerKey: 'certifications.items.ai.issuer',
    titleKey: 'certifications.items.ai.title',
    dateKey: 'certifications.items.ai.date',
    descriptionKey: 'certifications.items.ai.description',
  },
]
