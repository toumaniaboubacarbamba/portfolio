'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  email: string
}

export function CopyEmailButton({ email }: Props) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const input = document.createElement('textarea')
      input.value = email
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }

    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 2200)
  }

  return (
    <button
      type="button"
      className="btn ghost"
      onClick={copy}
      aria-label={copied ? 'Adresse email copiée dans le presse-papiers' : `Copier l’adresse ${email}`}
      aria-live="polite"
    >
      {copied ? 'Email copié ✓' : 'Copier l’email'}
    </button>
  )
}
