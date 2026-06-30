import { useTranslation } from 'react-i18next'
import { interests } from '../../data/interests'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'

export function InterestsSection() {
  const { t } = useTranslation()

  return (
    <MotionSection className="container py-16" id="interests">
      <SectionHeading
        align="center"
        eyebrow={t('sections.interests.eyebrow')}
        title={t('sections.interests.title')}
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((interest) => (
          <article
            className="glass-panel rounded-lg p-5"
            key={interest.labelKey}
          >
            <div className="mb-5 inline-flex size-10 items-center justify-center rounded-md bg-primarySoft text-primary">
              <Icon className="size-5" name={interest.icon} />
            </div>
            <h3 className="font-semibold text-foreground">
              {t(interest.labelKey)}
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              {t(interest.descriptionKey)}
            </p>
          </article>
        ))}
      </div>
    </MotionSection>
  )
}
