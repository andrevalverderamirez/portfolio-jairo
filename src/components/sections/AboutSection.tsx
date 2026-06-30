import { useTranslation } from 'react-i18next'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'

export function AboutSection() {
  const { t } = useTranslation()
  const aboutParagraphs = [
    'sections.about.paragraphs.0',
    'sections.about.paragraphs.1',
    'sections.about.paragraphs.2',
    'sections.about.paragraphs.3',
    'sections.about.paragraphs.4',
  ]
  const philosophyParagraphs = [
    'sections.philosophy.paragraphs.0',
    'sections.philosophy.paragraphs.1',
    'sections.philosophy.paragraphs.2',
    'sections.philosophy.paragraphs.3',
  ]

  return (
    <MotionSection className="container py-16" id="about">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow={t('sections.about.eyebrow')}
          title={t('sections.about.title')}
        />
        <div className="space-y-6">
          <div className="glass-panel rounded-lg p-6 sm:p-8">
            <div className="space-y-5">
              {aboutParagraphs.map((key) => (
                <p className="text-base leading-8 text-muted" key={key}>
                  {t(key)}
                </p>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-lg p-6 sm:p-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
              {t('sections.philosophy.eyebrow')}
            </p>
            <h3 className="text-2xl font-semibold text-foreground">
              {t('sections.philosophy.title')}
            </h3>
            <div className="mt-5 space-y-5">
              {philosophyParagraphs.map((key) => (
                <p className="text-base leading-8 text-muted" key={key}>
                  {t(key)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  )
}
