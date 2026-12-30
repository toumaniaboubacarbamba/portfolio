'use client'
import { useEffect, useRef } from 'react'

type Mode = 'rain' | 'harmattan' | 'none'

export function Weather({ mode = 'rain' }: { mode?: Mode }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (mode === 'none') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let raf = 0

    // --- Pluie : traits fins qui tombent en biais ---
    const rainCount = Math.min(90, Math.floor(innerWidth / 10))
    const drops = Array.from({ length: rainCount }, () => ({
      x: Math.random() * (innerWidth + 100),
      y: Math.random() * innerHeight,
      len: Math.random() * 12 + 10,
      speed: Math.random() * 7 + 9,
    }))

    // --- Harmattan : poussière en suspension qui dérive ---
    const dustCount = Math.min(60, Math.floor(innerWidth / 14))
    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.6 + 0.5,
      speed: Math.random() * 0.6 + 0.3,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.3,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = innerWidth
      h = innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      for (const d of drops) {
        if (d.x > w + 100) d.x = Math.random() * (w + 100)
        if (d.y > h) d.y = Math.random() * h
      }
      for (const p of dust) {
        if (p.x > w) p.x = Math.random() * w
        if (p.y > h) p.y = Math.random() * h
      }
    }
    resize()
    addEventListener('resize', resize)

    const cssVar = mode === 'rain' ? '--rain' : '--dust'
    const getColor = () =>
      getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim()
    let color = getColor()
    const obs = new MutationObserver(() => {
      color = getColor()
    })
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    let last = 0
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      if (t - last < 33) return
      last = t
      ctx.clearRect(0, 0, w, h)

      if (mode === 'rain') {
        ctx.strokeStyle = color
        ctx.lineWidth = 1
        ctx.beginPath()
        for (const d of drops) {
          ctx.moveTo(d.x, d.y)
          ctx.lineTo(d.x - d.len * 0.2, d.y + d.len)
          d.y += d.speed
          d.x -= d.speed * 0.2
          if (d.y > h) {
            d.y = -d.len
            d.x = Math.random() * (w + 100)
          }
        }
        ctx.stroke()
      } else {
        ctx.fillStyle = color
        for (const p of dust) {
          p.x += p.speed
          p.y += Math.sin(t / 2000 + p.phase) * 0.25
          if (p.x > w + 5) {
            p.x = -5
            p.y = Math.random() * h
          }
          ctx.globalAlpha = p.alpha
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }
    }

    const start = () => {
      if (!raf && !document.hidden) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }
    const onVisibilityChange = () => {
      if (document.hidden) stop()
      else start()
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    start()

    return () => {
      stop()
      removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      obs.disconnect()
    }
  }, [mode])

  if (mode === 'none') return null

  return (
    <>
      {mode === 'harmattan' && <div className="haze" aria-hidden />}
      <canvas ref={ref} className="weather" aria-hidden />
    </>
  )
}
