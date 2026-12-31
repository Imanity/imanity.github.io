import {
  parsePhotoFootprintRange,
  PhotoFootprint,
  stringifyPhotoFootprintRange,
  type PhotoFootprintRange,
  type PhotoMapView,
} from '@imanity/tabi-gallery'
import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { photoFootprintPath } from '../app/routes'
import { useGallery } from '../gallery/GalleryProvider'
import { useI18n } from '../i18n/I18nProvider'

/** The view stays in this history entry, so going back from a photo returns to the same place. */
function readSavedView(): PhotoMapView | undefined {
  const view = (window.history.state as { footprintView?: Partial<PhotoMapView> } | null)?.footprintView
  return view && [view.latitude, view.longitude, view.zoom].every(Number.isFinite)
    ? (view as PhotoMapView)
    : undefined
}

function saveView(footprintView: PhotoMapView) {
  // The map can report a last move while the next page is already opening.
  if (window.location.pathname !== photoFootprintPath) return
  window.history.replaceState({ footprintView }, '')
}

function saveRange(range: PhotoFootprintRange) {
  const search = new URLSearchParams({ range: stringifyPhotoFootprintRange(range) })
  window.history.replaceState(window.history.state, '', `${photoFootprintPath}?${search}`)
}

export function PhotoFootprintPage() {
  const { error, loading, photos, reload } = useGallery()
  const { locale, t } = useI18n()
  const [range] = useState(
    () => parsePhotoFootprintRange(new URLSearchParams(window.location.search).get('range')) ?? '1y',
  )
  const [view] = useState(readSavedView)

  if (loading) {
    return <p className="gallery-load-state">{t.photos.loading}</p>
  }

  if (error) {
    return (
      <div className="gallery-load-state gallery-load-error" role="alert">
        <p>{t.photos.loadError(error)}</p>
        <button className="button button-ghost" onClick={reload} type="button">
          {t.common.reload}
        </button>
      </div>
    )
  }

  return (
    <div className="footprint-page">
      <PhotoFootprint
        defaultRange={range}
        defaultView={view}
        getPhotoHref={(photo) => `/photos/${encodeURIComponent(photo.id)}`}
        heading={
          <>
            <a className="photo-back-link" href="/photos">
              <ArrowLeft aria-hidden="true" size={18} />
              {t.photoDetail.back}
            </a>
            <h1>{t.routes.photoFootprint.title}</h1>
          </>
        }
        locale={locale}
        onRangeChange={saveRange}
        onViewChange={saveView}
        photos={photos}
      />
    </div>
  )
}
