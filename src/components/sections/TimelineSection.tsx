import { useTranslation } from 'react-i18next'
import { certifications, education, experience } from '../../data/timeline'
import type { TimelineItem } from '../../types/portfolio'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'

function TimelineList({ items }: { items: TimelineItem[] }) {
  const { t } = useTranslation()

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          className="relative rounded-lg border border-border/70 bg-surface/55 p-5 pl-7 shadow-soft backdrop-blur"
          key={item.titleKey}
        >
          <span className="absolute left-0 top-6 size-2 -translate-x-1/2 rounded-full bg-secondary" />
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            <Icon className="size-4" name="calendar" />
            {t(item.periodKey)}
          </p>
          <h3 className="text-lg font-semibold text-foreground">
            {t(item.titleKey)}
          </h3>
          <p className="mt-1 text-sm font-medium text-primary">
            {t(item.institutionKey)}
          </p>
          <p className="mt-3 leading-7 text-muted">{t(item.descriptionKey)}</p>
        </article>
      ))}
    </div>
  )
}

export function TimelineSection() {
  const { t } = useTranslation()

  return (
    <MotionSection className="container py-16" id="experience">
      <SectionHeading
        align="center"
        eyebrow={t('sections.experience.eyebrow')}
        title={t('sections.experience.title')}
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <div className="glass-panel rounded-lg p-6">
          <TimelineList items={experience} />
        </div>
        <div className="space-y-5">
          <div className="glass-panel rounded-lg p-6">
            <SectionHeading
              eyebrow={t('sections.education.eyebrow')}
              title={t('sections.education.title')}
            />
            <div className="mt-6">
              <TimelineList items={education} />
            </div>
          </div>
          <div className="glass-panel rounded-lg p-6">
            <SectionHeading
              eyebrow={t('sections.certifications.eyebrow')}
              title={t('sections.certifications.title')}
            />
            <div className="mt-6 grid gap-4">
              {certifications.map((certification) => (
                <article
                  className="rounded-md border border-border/70 bg-surface/55 p-5"
                  key={certification.titleKey}
                >
                  <p className="text-sm font-medium text-secondary">
                    {t(certification.issuerKey)} - {t(certification.dateKey)}
                  </p>
                  <h3 className="mt-2 font-semibold text-foreground">
                    {t(certification.titleKey)}
                  </h3>
                  <p className="mt-2 leading-7 text-muted">
                    {t(certification.descriptionKey)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  )
}
