import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

export const Experiences: CollectionConfig = {
  slug: 'experiences',
  labels: { singular: 'Étape du parcours', plural: 'Parcours' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'organization', 'kind', 'period', 'order'],
  },
  access: { read: () => true },
  hooks: {
    afterChange: [
      () => {
        revalidatePath('/')
      },
    ],
    afterDelete: [
      () => {
        revalidatePath('/')
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Intitulé' },
    { name: 'organization', type: 'text', required: true, label: 'Établissement / entreprise' },
    { name: 'current', type: 'checkbox', defaultValue: false, label: 'En cours' },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'formation',
      label: 'Type',
      options: [
        { label: 'Formation', value: 'formation' },
        { label: 'Stage', value: 'stage' },
        { label: 'Certification', value: 'certification' },
        { label: 'Expérience', value: 'experience' },
      ],
    },
    {
      name: 'period',
      type: 'text',
      label: 'Période',
      admin: { description: 'Ex : Juin – Déc. 2025' },
    },
    { name: 'location', type: 'text', label: 'Lieu', admin: { description: 'Ex : Abidjan' } },
    { name: 'description', type: 'textarea', label: 'Description courte' },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      label: 'Ordre',
      admin: {
        description: 'Plus petit = affiché en premier. Mets 1 pour l’étape la plus récente.',
      },
    },
    { name: 'published', type: 'checkbox', defaultValue: true, label: 'Visible sur le site' },
  ],
}
