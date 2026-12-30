import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionBeforeValidateHook,
  CollectionConfig,
} from 'payload'
import { revalidatePath } from 'next/cache'
import { validateHttpUrl } from '@/lib/validation'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const ensureSlug: CollectionBeforeValidateHook = ({ data }) => {
  if (data && !data.slug && data.name) data.slug = slugify(data.name)
  return data
}

const refresh: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  revalidatePath('/')
  if (doc?.slug) revalidatePath(`/projets/${doc.slug}`)
  if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
    revalidatePath(`/projets/${previousDoc.slug}`)
  }
  return doc
}

const refreshOnDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidatePath('/')
  if (doc?.slug) revalidatePath(`/projets/${doc.slug}`)
  return doc
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'altitude', 'order'],
  },
  access: { read: () => true },
  hooks: {
    beforeValidate: [ensureSlug],
    afterChange: [refresh],
    afterDelete: [refreshOnDelete],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Nom' },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      label: 'Adresse (slug)',
      admin: {
        position: 'sidebar',
        description: 'Généré automatiquement à partir du nom si tu le laisses vide.',
      },
    },
    { name: 'summary', type: 'textarea', required: true, label: 'Résumé' },
    {
      name: 'altitude',
      type: 'text',
      label: 'Altitude affichée',
      admin: { description: 'Ex : 2 450 m' },
    },
    {
      name: 'role',
      type: 'text',
      label: 'Mon rôle',
      admin: { description: 'Ex : Développeur backend' },
    },
    { name: 'year', type: 'text', label: 'Année / période', admin: { description: 'Ex : 2026' } },
    { name: 'stack', type: 'text', hasMany: true, label: 'Technologies' },
    { name: 'cover', type: 'upload', relationTo: 'media', label: 'Image principale' },
    {
      name: 'content',
      type: 'richText',
      label: 'Présentation détaillée',
      admin: { description: 'Problème, solution, difficultés, résultat…' },
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Captures d’écran',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', label: 'Légende' },
      ],
    },
    { name: 'repoUrl', type: 'text', label: 'Lien GitHub', validate: validateHttpUrl },
    { name: 'liveUrl', type: 'text', label: 'Lien du site / démo', validate: validateHttpUrl },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      label: 'Ordre',
      admin: { description: 'Plus petit = affiché en premier' },
    },
    { name: 'published', type: 'checkbox', defaultValue: true, label: 'Visible sur le site' },
  ],
}
