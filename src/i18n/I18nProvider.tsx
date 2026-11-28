import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react'
import { type Locale, type Localized, saveLocale } from './locales'
import { type Messages, messages } from './messages'

type I18nContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Messages
  /** Picks the current language from a `Localized` value. */
  localize: <T>(value: Localized<T>) => T
  /** "2025.8 - Present" -> "2025.8 – 至今" */
  formatPeriod: (period: string) => string
  /** Joins names the way the language lists them ("A, B, and C" / "A、B、C"). */
  formatList: (items: string[]) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function applyDocumentLocale(locale: Locale) {
  document.documentElement.lang = locale
}

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode
  initialLocale: Locale
}) {
  const [locale, setLocaleState] = useState(initialLocale)

  const setLocale = useCallback((next: Locale) => {
    // Update <html lang> before rendering so components that read it see the new language.
    applyDocumentLocale(next)
    saveLocale(next)
    setLocaleState(next)
  }, [])

  const value = useMemo<I18nContextValue>(() => {
    const t = messages[locale]
    const listFormat = new Intl.ListFormat(locale, { type: 'conjunction' })

    return {
      locale,
      setLocale,
      t,
      localize: (localized) => localized[locale],
      formatPeriod: (period) =>
        period.replace(/\s*-\s*/, ' – ').replace(/present/i, t.common.present),
      formatList: (items) => listFormat.format(items),
    }
  }, [locale, setLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)

  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider.')
  }

  return context
}
