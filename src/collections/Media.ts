import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf'],
    imageSizes: [
      { name: 'card', width: 640, withoutEnlargement: true },
      { name: 'detail', width: 1400, withoutEnlargement: true },
    ],
  },
  fields: [{ name: 'alt', type: 'text', label: 'Texte alternatif' }],
}
