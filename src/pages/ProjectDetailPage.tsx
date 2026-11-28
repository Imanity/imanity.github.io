import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Globe, Link2 } from 'lucide-react'
import { getProjectSlugFromPath } from '../app/routes'
import { GithubIcon } from '../components/ui/GithubIcon'
import { PageHeader } from '../components/ui/PageHeader'
import { getProjectHref, isExternalLink, type ProjectLink, projects } from '../content/projects'
import { useI18n } from '../i18n/I18nProvider'

function LinkIcon({ link, size }: { link: ProjectLink; size: number }) {
  if (link.kind === 'repo') {
    return <GithubIcon size={size} />
  }

  if (link.kind === 'site') {
    return <Globe aria-hidden="true" size={size} strokeWidth={1.8} />
  }

  return <Link2 aria-hidden="true" size={size} strokeWidth={1.8} />
}

function externalProps(link: ProjectLink) {
  return isExternalLink(link) ? { rel: 'noreferrer', target: '_blank' } : {}
}

export function ProjectDetailPage() {
  const { formatPeriod, localize, t } = useI18n()
  const slug = getProjectSlugFromPath(window.location.pathname)
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projects[projectIndex]

  if (!project) {
    return (
      <section className="page-stack">
        <PageHeader
          eyebrow={t.projectDetail.notFoundEyebrow}
          title={t.projectDetail.notFoundTitle}
          description={t.projectDetail.notFoundDescription}
        />
        <a className="photo-back-link" href="/projects">
          <ArrowLeft aria-hidden="true" size={18} />
          {t.projectDetail.back}
        </a>
      </section>
    )
  }

  const text = localize(project.text)
  const previousProject = projects[projectIndex - 1]
  const nextProject = projects[projectIndex + 1]

  return (
    <section className="project-detail">
      <nav className="photo-detail-toolbar" aria-label={t.projectDetail.navLabel}>
        <a className="photo-back-link" href="/projects">
          <ArrowLeft aria-hidden="true" size={18} />
          {t.projectDetail.back}
        </a>
        <span className="photo-counter">
          <strong>{projectIndex + 1}</strong> / {projects.length}
        </span>
      </nav>

      <header className="project-hero">
        <div className="project-hero-copy">
          <p className="project-hero-meta">
            <span className="status" data-status={project.status}>
              {t.projects.status[project.status]}
            </span>
            <span className="project-hero-period">
              <Clock aria-hidden="true" size={14} strokeWidth={2} />
              {formatPeriod(project.period)}
            </span>
          </p>
          <h1>{project.name}</h1>
          <p className="project-hero-summary">{text.summary}</p>

          {project.links.length > 0 ? (
            <div className="project-hero-actions">
              {project.links.map((link, index) => (
                <a
                  className={`button ${index === 0 ? 'button-primary' : 'button-ghost'}`}
                  href={link.href}
                  key={link.href}
                  {...externalProps(link)}
                >
                  {link.kind === 'repo' ? <GithubIcon size={17} /> : null}
                  {localize(link.label)}
                  {isExternalLink(link) ? (
                    <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} />
                  ) : (
                    <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
                  )}
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {project.image ? (
          <figure className="project-shot">
            <div className="project-shot-frame">
              <img
                alt={localize(project.image.alt)}
                decoding="async"
                height={project.image.height}
                src={project.image.src}
                width={project.image.width}
              />
            </div>
            {project.image.caption ? (
              <figcaption>{localize(project.image.caption)}</figcaption>
            ) : null}
          </figure>
        ) : null}
      </header>

      <div className="project-detail-layout">
        <div className="project-detail-main">
          <section className="project-section" aria-labelledby="project-overview">
            <h2 id="project-overview">{t.projectDetail.overview}</h2>
            <div className="project-overview">
              {text.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="project-section" aria-labelledby="project-features">
            <h2 id="project-features">{t.projectDetail.features}</h2>
            <ul className="feature-list">
              {text.features.map((feature, index) => (
                <li className="feature-item" key={feature.title}>
                  <span aria-hidden="true" className="feature-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="project-section" aria-labelledby="project-implementation">
            <h2 id="project-implementation">{t.projectDetail.implementation}</h2>
            <ul className="timeline-summary project-bullets">
              {text.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {text.credits && text.credits.length > 0 ? (
            <section className="project-section" aria-labelledby="project-credits">
              <h2 id="project-credits">{t.projectDetail.credits}</h2>
              <ul className="timeline-summary project-bullets">
                {text.credits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside aria-label={t.projectDetail.infoLabel} className="card project-aside">
          <dl className="project-meta">
            <div>
              <dt>{t.projectDetail.status}</dt>
              <dd>
                <span className="status" data-status={project.status}>
                  {t.projects.status[project.status]}
                </span>
              </dd>
            </div>
            <div>
              <dt>{t.projectDetail.period}</dt>
              <dd>{formatPeriod(project.period)}</dd>
            </div>
          </dl>

          <div className="project-aside-block">
            <p className="label">{t.projectDetail.stack}</p>
            <ul className="chip-list">
              {project.tags.map((tag) => (
                <li className="chip" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {project.links.length > 0 ? (
            <div className="project-aside-block">
              <p className="label">{t.projectDetail.links}</p>
              <ul className="profile-links project-links">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} {...externalProps(link)}>
                      <LinkIcon link={link} size={16} />
                      <span>{localize(link.label)}</span>
                      {isExternalLink(link) ? (
                        <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
                      ) : (
                        <ArrowRight aria-hidden="true" size={15} strokeWidth={2} />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      <nav className="photo-sequence project-sequence" aria-label={t.projectDetail.sequenceLabel}>
        {previousProject ? (
          <a href={getProjectHref(previousProject)}>
            <ArrowLeft aria-hidden="true" size={18} />
            <span>
              <small>{t.projectDetail.previous}</small>
              {previousProject.name}
            </span>
          </a>
        ) : (
          <span />
        )}
        {nextProject ? (
          <a href={getProjectHref(nextProject)}>
            <span>
              <small>{t.projectDetail.next}</small>
              {nextProject.name}
            </span>
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        ) : null}
      </nav>
    </section>
  )
}
