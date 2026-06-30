import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { heroStats, profile, socialLinks } from '../../data/profile'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'

export function HeroSection() {
  const { t } = useTranslation()
  const [photoLoaded, setPhotoLoaded] = useState(true)

  return (
    <section
      className="container grid min-h-screen items-center gap-10 pb-16 pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20"
      id="home"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-5 inline-flex rounded-sm border border-border/70 bg-surface/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-secondary backdrop-blur">
          {t('profile.eyebrow')}
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
          {t('profile.heroTitle')}
        </h1>
        <p className="mt-5 max-w-2xl text-xl font-medium text-primary">
          {t(profile.roleKey)}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          {t('profile.intro')}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#projects">
            <Icon className="size-4" name="rocket" />
            {t('common.viewProjects')}
          </ButtonLink>
          <ButtonLink href={profile.cvUrl} download>
            <Icon className="size-4" name="download" />
            {t('common.downloadCv')}
          </ButtonLink>
          <ButtonLink href="#contact" variant="ghost">
            <Icon className="size-4" name="messageSquare" />
            {t('common.contactMe')}
          </ButtonLink>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {socialLinks.map((link) => (
            <a
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border/70 bg-surface/60 px-3 py-2 text-sm font-medium text-muted backdrop-blur transition-colors duration-300 hover:text-primary"
              href={link.href}
              key={link.label}
              rel="noreferrer"
              target={link.href.startsWith('http') ? '_blank' : undefined}
            >
              <Icon className="size-4" name={link.icon} />
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="relative mx-auto w-full max-w-md"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="glass-panel overflow-hidden rounded-lg p-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-gradient-to-br from-primarySoft via-surfaceStrong to-secondary/25">
            {photoLoaded ? (
              <img
                alt={profile.name}
                className="h-full w-full object-cover"
                loading="eager"
                onError={() => setPhotoLoaded(false)}
                src={profile.photoUrl}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-7xl font-semibold text-primary">
                {profile.initials}
              </div>
            )}
            <div className="bg-background/95 absolute inset-x-4 bottom-4 rounded-md border border-border/50 p-4 shadow-glass backdrop-blur-xl">
              <p className="mb-1 text-sm font-semibold text-foreground">
                {profile.name}
              </p>
              <p className="text-sm font-semibold text-foreground">
                {t(profile.availabilityKey)}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                <Icon className="size-4" name="mapPin" />
                {t(profile.locationKey)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {heroStats.map((stat) => (
            <div
              className="glass-panel rounded-md p-4 text-center"
              key={stat.labelKey}
            >
              <p className="text-sm font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted">{t(stat.labelKey)}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
