import type { Photo } from '@imanity/tabi-gallery'

export type GalleryStats = {
  photoCount: number
  placeCount: number
  countries: string[]
}

export function getGalleryStats(photos: Photo[]): GalleryStats {
  const places = new Set<string>()
  const countries = new Set<string>()

  for (const photo of photos) {
    if (photo.location?.label) {
      places.add(photo.location.label)
    }
    if (photo.location?.country) {
      countries.add(photo.location.country)
    }
  }

  return {
    photoCount: photos.length,
    placeCount: places.size,
    countries: [...countries],
  }
}
