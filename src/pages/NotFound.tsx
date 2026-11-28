import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'

export function NotFound() {
  const { t } = useI18n()

  return (
    <section className="not-found">
      <p className="eyebrow">{t.notFound.eyebrow}</p>
      <h1 aria-label={t.notFound.codeLabel} className="not-found-code">
        4<em>0</em>4
      </h1>
      <p>{t.notFound.message}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="/">
          {t.notFound.home}
          <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
        </a>
        <a className="button button-ghost" href="/photos">
          {t.notFound.photos}
        </a>
      </div>
    </section>
  )
}
