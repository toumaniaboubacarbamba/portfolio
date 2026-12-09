'use client'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'day' | 'night'>('day')

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as 'day' | 'night') ?? 'day')
  }, [])

  const toggle = () => {
    const next = theme === 'day' ? 'night' : 'day'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {}
    setTheme(next)
  }

  return (
    <button className="theme-toggle" onClick={toggle} aria-label="Basculer jour / nuit">
      {theme === 'day' ? '☾ NUIT' : '☀ AUBE'}
    </button>
  )
}
