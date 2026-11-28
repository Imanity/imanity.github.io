import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { GithubIcon } from '../components/ui/GithubIcon'
import { PageHeader } from '../components/ui/PageHeader'
import { isCurrentPeriod, profile } from '../content/profile'
import { useI18n } from '../i18n/I18nProvider'

export function About() {
  const { formatPeriod, localize, t } = useI18n()
  const profileText = localize(profile.text)
  const githubLabel = profile.links.github.replace(/^https?:\/\//, '')

  return (
    <section className="page-stack">
      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title} />

      <div className="about-layout">
        <aside aria-label={t.about.profileLabel} className="card profile-card">
          <span aria-hidden="true" className="avatar">
            RJ
          </span>

          <div>
            <h2>{profile.name}</h2>
            <p className="profile-location">
              <MapPin aria-hidden="true" size={15} strokeWidth={2} />
              {profileText.location} · {profileText.city}
            </p>
          </div>

          <p className="profile-intro">{profileText.intro}</p>

          {profileText.focus.length > 0 ? (
            <ul className="chip-list">
              {profileText.focus.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          <ul className="profile-links">
            <li>
              <a href={profile.links.github} rel="noreferrer" target="_blank">
                <GithubIcon size={16} />
                <span>{githubLabel}</span>
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.links.email}`}>
                <Mail aria-hidden="true" size={16} strokeWidth={1.8} />
                <span>{profile.links.email}</span>
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
              </a>
            </li>
          </ul>
        </aside>

        <section className="timeline" aria-labelledby="experience-heading">
          <header className="section-head">
            <div>
              <p className="eyebrow">{t.about.experienceEyebrow}</p>
              <h2 id="experience-heading">{t.about.experienceTitle}</h2>
            </div>
          </header>

          <ol className="timeline-list">
            {profile.experiences.map((experience) => {
              const text = localize(experience.text)

              return (
                <li
                  className="timeline-item"
                  data-current={isCurrentPeriod(experience.period)}
                  key={experience.period}
                >
                  <div className="timeline-head">
                    <h3>{text.title}</h3>
                    <span className="timeline-period">{formatPeriod(experience.period)}</span>
                  </div>

                  <p className="timeline-org">
                    <span>{text.organization}</span>
                    {text.location ? (
                      <span className="timeline-location">
                        <MapPin aria-hidden="true" size={13} strokeWidth={2} />
                        {text.location}
                      </span>
                    ) : null}
                  </p>

                  {text.summary.length > 0 ? (
                    <ul className="timeline-summary">
                      {text.summary.map((summary) => (
                        <li key={summary}>{summary}</li>
                      ))}
                    </ul>
                  ) : null}

                  {text.highlights.length > 0 ? (
                    <ul className="chip-list">
                      {text.highlights.map((highlight) => (
                        <li className="chip" key={highlight}>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </section>
  )
}
