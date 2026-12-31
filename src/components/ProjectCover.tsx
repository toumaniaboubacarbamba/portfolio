'use client'

import { useState } from 'react'
import Image from 'next/image'

type Props = {
  src?: string | null
  alt: string
  name: string
  altitude?: string | null
  width?: number
  height?: number
  sizes: string
  variant?: 'card' | 'detail'
  priority?: boolean
}

const DENT_PATH =
  'M0 90 L0 64 C 45 50, 88 46, 130 58 C 168 68, 200 42, 232 16 C 237 11, 244 13, 247 20 L 254 36 C 260 34, 266 28, 272 24 C 277 20, 282 24, 286 32 C 298 54, 322 64, 360 58 L 360 90 Z'

export function ProjectCover({
  src,
  alt,
  name,
  altitude,
  width = 1200,
  height = 675,
  sizes,
  variant = 'card',
  priority = false,
}: Props) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    if (variant === 'detail') {
      return (
        <Image
          className="detail-cover"
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
        />
      )
    }

    return (
      <div className="card-cover-wrap">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="card-cover"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  if (variant === 'detail') return null

  return (
    <div className="card-cover-wrap card-cover-placeholder" aria-hidden>
      <svg viewBox="0 0 360 90" preserveAspectRatio="none">
        <path d={DENT_PATH} fill="currentColor" />
      </svg>
      <span className="mono">{altitude ? `▲ ${altitude}` : name}</span>
    </div>
  )
}
