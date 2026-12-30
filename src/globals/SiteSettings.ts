import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { validateHttpUrl } from '@/lib/validation'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Réglages du site',
  access: { read: () => true },
  hooks: {
    afterChange: [
      () => {
        revalidatePath('/', 'layout')
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Camp de base',
          fields: [
            {
              name: 'coordinates',
              type: 'text',
              defaultValue: '7°24′N 7°33′W',
              label: 'Coordonnées (Man, Tonkpi)',
            },
            {
              name: 'heroTitle',
              type: 'textarea',
              required: true,
              label: 'Titre principal',
              defaultValue: 'Toumani,\ndéveloppeur backend & mobile.',
            },
            { name: 'heroSubtitle', type: 'textarea', label: 'Sous-titre' },
            { name: 'stack', type: 'text', hasMany: true, label: 'Stack affichée' },
            {
              name: 'about',
              type: 'textarea',
              label: 'Présentation (sous le hero)',
              admin: {
                description: '2 à 4 phrases : qui tu es, ce que tu fais, ce que tu cherches.',
              },
            },
            {
              name: 'available',
              type: 'checkbox',
              defaultValue: true,
              label: 'Afficher la pastille de disponibilité',
            },
            {
              name: 'availabilityText',
              type: 'text',
              defaultValue: 'Ouvert aux stages et aux postes',
              label: 'Texte de disponibilité',
            },
            {
              name: 'weather',
              type: 'select',
              label: 'Ambiance météo',
              defaultValue: 'rain',
              options: [
                { label: 'Pluie', value: 'rain' },
                { label: 'Harmattan (brume de poussière)', value: 'harmattan' },
                { label: 'Aucune', value: 'none' },
              ],
            },
          ],
        },
        {
          label: 'Paroi technique',
          fields: [
            {
              name: 'wallTitle',
              type: 'text',
              defaultValue: 'Projets complexes',
              label: 'Titre de la section',
            },
          ],
        },
        {
          label: 'Sommet',
          fields: [
            {
              name: 'summitTitle',
              type: 'text',
              defaultValue: 'On se parle ?',
              label: 'Titre de la section',
            },
            { name: 'summitText', type: 'textarea', label: 'Texte' },
            { name: 'contactEmail', type: 'email', required: true, label: 'Email de contact' },
            {
              name: 'whatsapp',
              type: 'text',
              label: 'Numéro WhatsApp',
              admin: { description: 'Format international, sans + ni espaces. Ex : 225XXXXXXXXXX' },
            },
            { name: 'cv', type: 'upload', relationTo: 'media', label: 'CV (PDF)' },
            { name: 'github', type: 'text', label: 'GitHub', validate: validateHttpUrl },
            { name: 'linkedin', type: 'text', label: 'LinkedIn', validate: validateHttpUrl },
          ],
        },
        {
          label: 'Partage',
          fields: [
            {
              name: 'seoTitle',
              type: 'text',
              label: 'Titre (onglet et aperçu)',
              admin: {
                description:
                  'Idéalement moins de 60 caractères. Ex : Toumani — Développeur Backend & Mobile',
              },
            },
            {
              name: 'seoDescription',
              type: 'textarea',
              maxLength: 160,
              label: 'Description (aperçu et Google)',
              admin: { description: '160 caractères maximum, une ou deux phrases.' },
            },
          ],
        },
      ],
    },
  ],
}
