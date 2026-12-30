import type { Media } from '@/payload-types'

export const mediaOf = (m: unknown): Media | null =>
  m && typeof m === 'object' ? (m as Media) : null

export const mediaUrl = (m: unknown): string | null => mediaOf(m)?.url ?? null
