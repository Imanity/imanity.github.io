import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
// Only referenced by the Japanese font stack, so other languages never download it.
import '@fontsource-variable/noto-sans-jp'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@imanity/tabi-gallery/style.css'
import { App } from './app/App'
import { GalleryProvider } from './gallery/GalleryProvider'
import { applyDocumentLocale, I18nProvider } from './i18n/I18nProvider'
import { detectLocale } from './i18n/locales'
import './styles/global.css'

const redirect = new URLSearchParams(window.location.search).get('redirect')

if (redirect) {
  window.history.replaceState(null, '', redirect)
}

const initialLocale = detectLocale()
applyDocumentLocale(initialLocale)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider initialLocale={initialLocale}>
      <GalleryProvider>
        <App />
      </GalleryProvider>
    </I18nProvider>
  </StrictMode>,
)
