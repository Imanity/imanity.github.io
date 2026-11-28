import { Check, ChevronDown, Languages } from 'lucide-react'
import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react'
import { useI18n } from '../../i18n/I18nProvider'
import { type Locale, localeNames, locales, localeShortNames } from '../../i18n/locales'

/** Recognisable whichever language the page is in. */
const tooltip = 'Language · 语言 · 言語'

export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const menuId = useId()

  const focusItem = (index: number) => {
    itemRefs.current[(index + locales.length) % locales.length]?.focus()
  }

  const close = (restoreFocus: boolean) => {
    setOpen(false)
    if (restoreFocus) buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return

    // Start on the current language, as a native select would.
    focusItem(locales.indexOf(locale))

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  const choose = (next: Locale) => {
    setLocale(next)
    close(true)
  }

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
    }
  }

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const index = itemRefs.current.findIndex((item) => item === document.activeElement)
    const moves: Record<string, () => void> = {
      ArrowDown: () => focusItem(index + 1),
      ArrowUp: () => focusItem(index - 1),
      Home: () => focusItem(0),
      End: () => focusItem(locales.length - 1),
      Escape: () => close(true),
    }

    if (event.key === 'Tab') {
      setOpen(false)
    } else if (moves[event.key]) {
      event.preventDefault()
      moves[event.key]()
    }
  }

  return (
    <div className="language-switch" ref={rootRef}>
      <button
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`${t.language.label}: ${localeNames[locale]}`}
        className="language-switch-button"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={handleButtonKeyDown}
        ref={buttonRef}
        title={tooltip}
        type="button"
      >
        <Languages aria-hidden="true" size={16} strokeWidth={1.8} />
        <span aria-hidden="true" className="language-switch-current">
          {localeShortNames[locale]}
        </span>
        <ChevronDown aria-hidden="true" className="language-switch-chevron" size={14} strokeWidth={2} />
      </button>

      {open ? (
        <ul
          aria-label={t.language.label}
          className="language-menu"
          id={menuId}
          onKeyDown={handleMenuKeyDown}
          role="menu"
        >
          {locales.map((option, index) => (
            <li key={option} role="none">
              <button
                aria-checked={option === locale}
                lang={option}
                onClick={() => choose(option)}
                // Focus follows the pointer, so only one option is ever highlighted.
                onPointerMove={(event) => event.currentTarget.focus()}
                ref={(element) => {
                  itemRefs.current[index] = element
                }}
                role="menuitemradio"
                tabIndex={-1}
                type="button"
              >
                <span>{localeNames[option]}</span>
                {option === locale ? (
                  <Check aria-hidden="true" size={15} strokeWidth={2.2} />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
