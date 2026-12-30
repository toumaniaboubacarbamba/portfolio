'use client'
import { useSyncExternalStore } from 'react'

type Theme = 'day' | 'night'

const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => obs.disconnect()
}

const getSnapshot = (): Theme =>
  document.documentElement.dataset.theme === 'night' ? 'night' : 'day'

const getServerSnapshot = (): Theme => 'day'

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggle = () => {
    const next: Theme = theme === 'day' ? 'night' : 'day'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Basculer crépuscule / nuit"
      aria-pressed={theme === 'night'}
    >
      {theme === 'day' ? '☾ NUIT' : '☀ CRÉPUSCULE'}
    </button>
  )
}
