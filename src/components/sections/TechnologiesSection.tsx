import { useTranslation } from 'react-i18next'
import { technologyCategories } from '../../data/technologies'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'

export function TechnologiesSection() {
  const { t } = useTranslation()

  return (
    <MotionSection className="container py-16" id="technologies">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          eyebrow={t('sections.technologies.eyebrow')}
          title={t('sections.technologies.title')}
          description={t('sections.technologies.description')}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {technologyCategories.map((category) => (
            <article
              className="glass-panel rounded-lg p-5"
              key={category.labelKey}
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex size-10 items-center justify-center rounded-md bg-primarySoft text-primary">
                  <Icon className="size-5" name={category.icon} />
                </div>
                <h3 className="font-semibold text-foreground">
                  {t(category.labelKey)}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  )
}
