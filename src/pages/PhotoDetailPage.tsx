import { PhotoDetail } from '@imanity/tabi-gallery'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getPhotoIdFromPath } from '../app/routes'
import { PageHeader } from '../components/ui/PageHeader'
import { useGallery } from '../gallery/GalleryProvider'
import { useI18n } from '../i18n/I18nProvider'

function getPhotoHref(id: string) {
  return `/photos/${encodeURIComponent(id)}`
}

export function PhotoDetailPage() {
  const { error, loading, photos, reload } = useGallery()
  const { locale, t } = useI18n()
  const photoId = getPhotoIdFromPath(window.location.pathname)
  const photoIndex = photos.findIndex((photo) => photo.id === photoId)
  const photo = photos[photoIndex]

  if (loading) {
    return <p className="gallery-load-state">{t.photos.loading}</p>
  }

  if (error) {
    return (
      <section className="page-stack">
        <PageHeader
          eyebrow={t.photoDetail.errorEyebrow}
          title={t.photoDetail.errorTitle}
          description={error}
        />
        <button className="photo-back-link" onClick={reload} type="button">
          {t.common.reload}
        </button>
      </section>
    )
  }

  if (!photo) {
    return (
      <section className="page-stack">
        <PageHeader
          eyebrow={t.photoDetail.notFoundEyebrow}
          title={t.photoDetail.notFoundTitle}
          description={t.photoDetail.notFoundDescription}
        />
        <a className="photo-back-link" href="/photos">
          <ArrowLeft aria-hidden="true" size={18} />
          {t.photoDetail.back}
        </a>
      </section>
    )
  }

  const previousPhoto = photos[photoIndex - 1]
  const nextPhoto = photos[photoIndex + 1]

  return (
    <section className="photo-detail-page">
      <nav className="photo-detail-toolbar" aria-label={t.photoDetail.navLabel}>
        <a className="photo-back-link" href="/photos">
          <ArrowLeft aria-hidden="true" size={18} />
          {t.photoDetail.back}
        </a>
        <span className="photo-counter">
          <strong>{photoIndex + 1}</strong> / {photos.length}
        </span>
      </nav>

      <PhotoDetail
        getTagHref={(tag) => `/photos?tag=${encodeURIComponent(tag)}`}
        locale={locale}
        photo={photo}
      />

      <nav className="photo-sequence" aria-label={t.photoDetail.sequenceLabel}>
        {previousPhoto ? (
          <a className="photo-sequence-card" href={getPhotoHref(previousPhoto.id)}>
            <ArrowLeft aria-hidden="true" size={18} />
            <img
              alt=""
              height={previousPhoto.image.height}
              loading="lazy"
              src={previousPhoto.image.src}
              srcSet={previousPhoto.image.srcSet}
              width={previousPhoto.image.width}
            />
            <span>
              <small>{t.photoDetail.previous}</small>
              {previousPhoto.title}
            </span>
          </a>
        ) : (
          <span />
        )}
        {nextPhoto ? (
          <a className="photo-sequence-card" href={getPhotoHref(nextPhoto.id)}>
            <span>
              <small>{t.photoDetail.next}</small>
              {nextPhoto.title}
            </span>
            <img
              alt=""
              height={nextPhoto.image.height}
              loading="lazy"
              src={nextPhoto.image.src}
              srcSet={nextPhoto.image.srcSet}
              width={nextPhoto.image.width}
            />
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        ) : null}
      </nav>
    </section>
  )
}
