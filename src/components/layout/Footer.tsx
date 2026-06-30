import { useTranslation } from 'react-i18next'
import { profile, socialLinks } from '../../data/profile'
import { Icon } from '../ui/Icon'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border/60 py-10">
      <div className="container flex flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          {profile.name} - {t('profile.role')}
        </p>
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              aria-label={link.label}
              className="focus-ring rounded-sm p-2 text-muted transition-colors duration-300 hover:text-primary"
              href={link.href}
              key={link.label}
              rel="noreferrer"
              target={link.href.startsWith('http') ? '_blank' : undefined}
            >
              <Icon className="size-5" name={link.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
