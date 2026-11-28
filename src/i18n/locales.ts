export const locales = ['zh-CN', 'ja', 'en'] as const

export type Locale = (typeof locales)[number]

/** A value written once per language, e.g. `{ 'zh-CN': '照片', ja: '写真', en: 'Photos' }`. */
export type Localized<T> = Record<Locale, T>

export const localeNames: Localized<string> = {
  'zh-CN': '中文',
  ja: '日本語',
  en: 'English',
}

/** Shown in the header switch. */
export const localeShortNames: Localized<string> = {
  'zh-CN': '中',
  ja: '日',
  en: 'EN',
}

const STORAGE_KEY = 'locale'

/** Maps a language tag ("ja-JP", "zh-Hant-TW", "en") onto a supported locale. */
export function matchLocale(tag: string | null | undefined): Locale | null {
  if (!tag) return null
  const language = tag.toLowerCase().split(/[-_]/)[0]
  if (language === 'zh') return 'zh-CN'
  if (language === 'ja') return 'ja'
  if (language === 'en') return 'en'
  return null
}

/** Saved choice, then the browser's languages; English for anything else. */
export function detectLocale(): Locale {
  try {
    const saved = matchLocale(localStorage.getItem(STORAGE_KEY))
    if (saved) return saved
  } catch {
    // Storage can be unavailable (private mode).
  }

  for (const tag of navigator.languages ?? [navigator.language]) {
    const match = matchLocale(tag)
    if (match) return match
  }

  return 'en'
}

export function saveLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // The choice still applies to this visit.
  }
}
