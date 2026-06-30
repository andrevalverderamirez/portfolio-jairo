import { useTranslation } from 'react-i18next'
import { projects } from '../../data/projects'
import { ButtonLink } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'

export function ProjectsSection() {
  const { t } = useTranslation()

  return (
    <MotionSection className="container py-16" id="projects">
      <SectionHeading
        align="center"
        eyebrow={t('sections.projects.eyebrow')}
        title={t('sections.projects.title')}
        description={t('sections.projects.description')}
      />
      <div className="mt-12 grid gap-5">
        {projects.map((project) => (
          <article
            className="glass-panel grid overflow-hidden rounded-lg lg:grid-cols-[0.92fr_1.08fr]"
            key={project.slug}
          >
            <div className="min-h-72 border-b border-border/70 bg-primarySoft/50 lg:border-b-0 lg:border-r">
              <img
                alt={t(project.nameKey)}
                className="h-full min-h-72 w-full object-cover"
                loading="lazy"
                src={project.image}
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-sm border border-success/40 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                  {t(project.statusKey)}
                </span>
                <span className="text-sm text-muted">{project.slug}</span>
              </div>
              <h3 className="text-2xl font-semibold text-foreground">
                {t(project.nameKey)}
              </h3>
              <p className="mt-4 leading-7 text-muted">
                {t(project.descriptionKey)}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  ['common.problem', project.problemKey],
                  ['common.solution', project.solutionKey],
                  ['common.role', project.roleKey],
                ].map(([labelKey, valueKey]) => (
                  <div
                    className="rounded-md border border-border/70 bg-surface/45 p-4"
                    key={labelKey}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                      {t(labelKey)}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {t(valueKey)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Tag key={technology}>{technology}</Tag>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.repositoryUrl ? (
                  <ButtonLink
                    href={project.repositoryUrl}
                    rel="noreferrer"
                    target="_blank"
                    variant="secondary"
                  >
                    <Icon className="size-4" name="github" />
                    {t('common.viewRepository')}
                  </ButtonLink>
                ) : null}
                {project.demoUrl ? (
                  <ButtonLink href={project.demoUrl} variant="ghost">
                    <Icon className="size-4" name="externalLink" />
                    {t('common.viewDemo')}
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </MotionSection>
  )
}
