import { assets } from '@/config/assets'
import { brand } from './content'
import { familyOfficeContact } from './approvedContent'

export interface MediaAsset {
  name: string
  description: string
  path: string
  format: string
}

export const mediaKit = {
  intro:
    'Official brand assets and institutional boilerplate for authorised media, professional counterparties, and partnership communications. Use with discretion and in accordance with the usage guidelines below.',
  boilerplate: `${brand.name} (${brand.shortName}) is a single family office established in ${brand.established} to provide structured oversight of family wealth, strategic assets, governance, philanthropy, and succession. Founded by ${brand.chairman}, the office operates under board-led governance with defined investment policy discipline and a formal relationship with the Ola Olabinjo Foundation.`,
  usageGuidelines: [
    'Assets may be used only in connection with authorised coverage or professional correspondence relating to the Ola Olabinjo Family Office.',
    'Do not alter logo proportions, colours, or typography. Do not place logos on busy or low-contrast backgrounds.',
    'The formal signature lockup is reserved for letterhead, footer, and official correspondence contexts.',
    'Do not imply endorsement, partnership, or investment solicitation without written approval.',
    'Portfolio data, asset values, and private family information are never for public use.',
  ],
  assets: [
    {
      name: 'Brand Icon',
      description: 'Primary emblem for digital favicon, watermark, and compact applications.',
      path: assets.logoIcon,
      format: 'SVG',
    },
    {
      name: 'Horizontal Lockup — Light Background',
      description: 'Primary wordmark for ivory and light surfaces.',
      path: assets.logoHorizontalLight,
      format: 'SVG',
    },
    {
      name: 'Horizontal Lockup — Dark Background',
      description: 'Wordmark for charcoal, navy, and photographic backgrounds.',
      path: assets.logoHorizontalDark,
      format: 'PNG',
    },
    {
      name: 'Formal Signature Lockup',
      description: 'Stacked institutional signature for footer and formal documents.',
      path: assets.logoFormalDark,
      format: 'PNG',
    },
    {
      name: 'Brand Icon — Raster',
      description: 'High-resolution emblem for print and presentation contexts.',
      path: assets.logoIconRaster,
      format: 'PNG',
    },
  ] satisfies MediaAsset[],
  mediaContact: {
    email: familyOfficeContact.email,
    note: 'Media and institutional enquiries are reviewed within five business days. All correspondence is confidential.',
  },
}
