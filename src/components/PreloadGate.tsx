'use client'
import { useEffect } from 'react'

export function PreloadGate() {
  useEffect(() => {
    let id2 = 0
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => document.documentElement.classList.remove('preload'))
    })
    return () => {
      cancelAnimationFrame(id1)
      cancelAnimationFrame(id2)
    }
  }, [])
  return null
}