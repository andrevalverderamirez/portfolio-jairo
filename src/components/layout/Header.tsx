import { useTranslation } from 'react-i18next'
import { navigationItems } from '../../data/navigation'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { useTheme } from '../../hooks/useTheme'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'

export function Header() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const scrollProgress = useScrollProgress()
  const nextLanguage = i18n.language.startsWith('en') ? 'es' : 'en'

  return (
    <header className="bg-background/72 fixed inset-x-0 top-0 z-50 border-b border-border/50 backdrop-blur-xl">
      <div
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-secondary via-primary to-accent"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <div className="container flex min-h-16 items-center justify-between gap-3">
        <a
          href="#home"
          className="focus-ring rounded-sm text-sm font-semibold tracking-wide text-foreground"
          aria-label="Jairo Valverde"
        >
          Jairo Valverde
        </a>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          {navigationItems.map((item) => (
            <a
              className="focus-ring rounded-sm px-3 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground"
              href={`#${item.id}`}
              key={item.id}
            >
              {t(item.labelKey)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            aria-label={t('common.language')}
            className="min-h-10 px-3"
            onClick={() => void i18n.changeLanguage(nextLanguage)}
            type="button"
            variant="ghost"
          >
            {nextLanguage === 'en' ? t('common.english') : t('common.spanish')}
          </Button>
          <Button
            aria-label={t('common.theme')}
            className="min-h-10 px-3"
            onClick={toggleTheme}
            type="button"
            variant="secondary"
          >
            <Icon className="size-4" name={theme === 'dark' ? 'sun' : 'moon'} />
          </Button>
        </div>
      </div>
      <nav
        aria-label="Mobile navigation"
        className="container flex gap-1 overflow-x-auto border-t border-border/45 py-2 lg:hidden"
      >
        {navigationItems.map((item) => (
          <a
            className="focus-ring whitespace-nowrap rounded-sm px-3 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground"
            href={`#${item.id}`}
            key={item.id}
          >
            {t(item.labelKey)}
          </a>
        ))}
      </nav>
    </header>
  )
}
