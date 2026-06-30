import { useTranslation } from 'react-i18next'
import { skillCategories } from '../../data/skills'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'

export function SkillsSection() {
  const { t } = useTranslation()

  return (
    <MotionSection className="container py-16" id="skills">
      <SectionHeading
        align="center"
        eyebrow={t('sections.skills.eyebrow')}
        title={t('sections.skills.title')}
        description={t('sections.skills.description')}
      />
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {skillCategories.map((category) => (
          <article className="glass-panel rounded-lg p-6" key={category.labelKey}>
            <div className="mb-5 flex items-center gap-3">
              <div className="inline-flex size-11 items-center justify-center rounded-md bg-primarySoft text-primary">
                <Icon className="size-5" name={category.icon} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {t(category.labelKey)}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </MotionSection>
  )
}
