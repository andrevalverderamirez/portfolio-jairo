import { useTranslation } from 'react-i18next'
import { currentStatus } from '../../data/currentStatus'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'

export function CurrentStatusSection() {
  const { t } = useTranslation()

  return (
    <MotionSection className="container py-16" id="now">
      <SectionHeading
        align="center"
        eyebrow={t('sections.now.eyebrow')}
        title={t('sections.now.title')}
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {currentStatus.map((item) => (
          <article className="glass-panel rounded-lg p-6" key={item.labelKey}>
            <div className="mb-5 inline-flex size-11 items-center justify-center rounded-md bg-primarySoft text-primary">
              <Icon className="size-5" name={item.icon} />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              {t(item.labelKey)}
            </h3>
            <p className="mt-3 leading-7 text-muted">
              {t(item.descriptionKey)}
            </p>
          </article>
        ))}
      </div>
    </MotionSection>
  )
}
