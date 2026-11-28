import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { getProjectHref, isExternalLink, projects } from '../content/projects'
import { useI18n } from '../i18n/I18nProvider'

export function Projects() {
  const { formatPeriod, localize, t } = useI18n()

  return (
    <section className="page-stack">
      <PageHeader eyebrow={t.projects.eyebrow} title={t.projects.title} />

      <div className="project-grid">
        {projects.map((project, index) => {
          const text = localize(project.text)
          const primaryLink = project.links[0]
          const primaryLabel = primaryLink ? localize(primaryLink.label) : ''

          return (
            <article className="card project-card" key={project.slug}>
              {project.image ? (
                <div className="project-card-media">
                  <img
                    alt={localize(project.image.alt)}
                    decoding="async"
                    height={project.image.height}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    src={project.image.src}
                    width={project.image.width}
                  />
                </div>
              ) : null}

              <div className="project-card-top">
                <span aria-hidden="true" className="project-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="status" data-status={project.status}>
                  {t.projects.status[project.status]}
                </span>
              </div>

              <div className="project-card-body">
                <h2>
                  <a className="project-card-link" href={getProjectHref(project)}>
                    {project.name}
                  </a>
                </h2>
                <p>{text.summary}</p>
              </div>

              <ul className="chip-list" aria-label={t.projects.stackLabel(project.name)}>
                {project.tags.map((tag) => (
                  <li className="chip" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="project-card-foot">
                <span className="project-card-period">
                  <Clock aria-hidden="true" size={14} strokeWidth={2} />
                  {formatPeriod(project.period)}
                </span>

                <div className="project-card-actions">
                  {primaryLink ? (
                    isExternalLink(primaryLink) ? (
                      <a
                        aria-label={t.projects.opensInNewTab(primaryLabel, project.name)}
                        className="project-card-open"
                        href={primaryLink.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {primaryLabel}
                        <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
                      </a>
                    ) : (
                      <a className="project-card-open" href={primaryLink.href}>
                        {primaryLabel}
                        <ArrowRight aria-hidden="true" size={15} strokeWidth={2} />
                      </a>
                    )
                  ) : null}
                  <span aria-hidden="true" className="project-card-more">
                    {t.projects.details}
                    <ArrowRight size={16} strokeWidth={2} />
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
