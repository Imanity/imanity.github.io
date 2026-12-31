import { useMemo, useState } from 'react'
import {
  PhotoMapFilter,
  PhotoMasonry,
  PhotoTagFilter,
  usePhotoSearch,
} from '@imanity/tabi-gallery'
import { Footprints } from 'lucide-react'
import { photoFootprintPath } from '../app/routes'
import { PageHeader } from '../components/ui/PageHeader'
import { useGallery } from '../gallery/GalleryProvider'
import { getGalleryStats } from '../gallery/galleryStats'
import {
  createRandomPhotoRanks,
  createDefaultPhotoRanks,
  getPhotoSortSeed,
  renewPhotoSortSeed,
  sortPhotos,
  type PhotoSortOrder,
} from '../gallery/sortPhotos'
import { useI18n } from '../i18n/I18nProvider'

const sortOrders: PhotoSortOrder[] = ['default', 'score-desc', 'random', 'taken-at-desc', 'taken-at-asc']

export function Photos() {
  const { locale } = useI18n()
  const { loading } = useGallery()

  // Tag names change with the language, so start the filters afresh after a switch;
  // tags from the URL can only be translated once the taxonomy has loaded.
  return <PhotoBrowser key={`${locale}:${loading ? 'loading' : 'ready'}`} />
}

function PhotoBrowser() {
  const { error, loading, localizeTag, photos, reload } = useGallery()
  const { formatList, locale, t } = useI18n()
  const [sortOrder, setSortOrder] = useState<PhotoSortOrder>(() => {
    try {
      const saved = sessionStorage.getItem('gallery:sort-order')
      if (saved === 'score-weighted') return 'default'
      if (sortOrders.some((order) => order === saved)) return saved as PhotoSortOrder
    } catch { /* Use the default without storage. */ }
    return 'default'
  })
  const [seed, setSeed] = useState(getPhotoSortSeed)
  const requestedTags = [
    ...new Set(
      new URLSearchParams(window.location.search)
        .getAll('tag')
        .map((tag) => tag.trim())
        .filter(Boolean)
        // A shared link may carry the tag in another language.
        .map(localizeTag),
    ),
  ]
  const {
    clearMapSelection,
    clearSearch,
    clearTags,
    facets,
    results,
    search,
    selectMapPhotos,
    toggleTag,
  } = usePhotoSearch(photos, { selectedTags: requestedTags })
  const randomRanks = useMemo(() => createRandomPhotoRanks(photos, seed), [photos, seed])
  const defaultRanks = useMemo(() => createDefaultPhotoRanks(photos, seed), [photos, seed])
  const sortedResults = useMemo(
    () => sortPhotos(results, sortOrder, randomRanks, defaultRanks),
    [randomRanks, results, sortOrder, defaultRanks],
  )
  const stats = useMemo(() => getGalleryStats(photos), [photos])
  const hasFilters =
    search.selectedTags.length > 0 || search.selectedPhotoIds.length > 0
  const description =
    !loading && !error && stats.photoCount > 0
      ? t.photos.description(stats.photoCount, stats.placeCount, formatList(stats.countries))
      : undefined
  const sortHints: Partial<Record<PhotoSortOrder, string>> = t.photos.sortHints

  return (
    <section className="page-stack photos-page">
      <PageHeader description={description} eyebrow={t.photos.eyebrow} title={t.photos.title} />

      {loading ? <p className="gallery-load-state">{t.photos.loading}</p> : null}
      {error ? (
        <div className="gallery-load-state gallery-load-error" role="alert">
          <p>{t.photos.loadError(error)}</p>
          <button className="button button-ghost" onClick={reload} type="button">
            {t.common.reload}
          </button>
        </div>
      ) : null}

      {!loading && !error ? (
        <div className="photo-browser">
          <div className="photo-results">
            <header className="photo-results-heading">
              <p>
                <strong>{results.length}</strong>
                <span>{t.photos.total(photos.length)}</span>
              </p>
              <div className="photo-results-controls">
                {hasFilters ? (
                  <button className="text-button" onClick={clearSearch} type="button">
                    {t.photos.clearFilters}
                  </button>
                ) : null}
                <div aria-label={t.photos.sortLabel} className="segmented" role="group">
                  {sortOrders.map((order) => (
                    <button
                      aria-pressed={sortOrder === order}
                      key={order}
                      title={sortHints[order]}
                      onClick={() => {
                        setSortOrder(order)
                        try { sessionStorage.setItem('gallery:sort-order', order) } catch { /* Optional persistence. */ }
                      }}
                      type="button"
                    >
                      {t.photos.sort[order]}
                    </button>
                  ))}
                </div>
                {sortOrder === 'random' || sortOrder === 'default' ? (
                  <button className="text-button" onClick={() => setSeed(renewPhotoSortSeed())} type="button">
                    {t.photos.shuffle}
                  </button>
                ) : null}
              </div>
            </header>

            <PhotoMasonry
              getPhotoHref={(photo) => `/photos/${encodeURIComponent(photo.id)}`}
              locale={locale}
              photos={sortedResults}
            />
          </div>

          <aside className="photo-sidebar" aria-label={t.photos.filtersLabel}>
            <PhotoMapFilter
              actions={
                <a className="footprint-link" href={photoFootprintPath}>
                  <Footprints aria-hidden="true" size={14} strokeWidth={1.9} />
                  {t.routes.photoFootprint.label}
                </a>
              }
              locale={locale}
              onClear={clearMapSelection}
              onSelectPhotos={selectMapPhotos}
              photos={photos}
              selectedPhotoIds={search.selectedPhotoIds}
              title={t.photos.mapTitle}
            />
            <PhotoTagFilter
              locale={locale}
              onClear={clearTags}
              onToggle={toggleTag}
              selectedTags={search.selectedTags}
              tags={facets.tags}
              title={t.photos.tagsTitle}
            />
          </aside>
        </div>
      ) : null}
    </section>
  )
}
