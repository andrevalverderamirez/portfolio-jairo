import type { Profile, SocialLink, StatItem } from '../types/portfolio'

export const profile: Profile = {
  name: 'Jairo Andre Valverde Ramírez',
  roleKey: 'profile.role',
  locationKey: 'profile.location',
  email: 'andrevalverderamirez@gmail.com',
  phone: '(+506) 6205-6539',
  cvUrl: '/Jairo_Valverde_CV.pdf',
  photoUrl: '/profile-photo.jpg',
  initials: 'JV',
  availabilityKey: 'profile.availability',
}

export const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jairo-andre-valverde-ram%C3%ADrez-167858417',
    icon: 'linkedin',
  },
  {
    label: 'Telefono',
    href: 'tel:+50662056539',
    icon: 'phone',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: 'mail',
  },
]

export const heroStats: StatItem[] = [
  { value: 'UNA', labelKey: 'profile.stats.education' },
  { value: 'Full Stack', labelKey: 'profile.stats.role' },
  { value: 'Frontend', labelKey: 'profile.stats.frontend' },
]
