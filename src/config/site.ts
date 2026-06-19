import { brand } from '@/data/content'

export const site = {
  url: import.meta.env.VITE_SITE_URL ?? 'https://olaolabinjo.com',
  foundationUrl: import.meta.env.VITE_FOUNDATION_URL ?? 'https://www.theolaolabinjofoundation.org',
  /** External Family Office Portal URL — set when API/link is available */
  portalUrl: import.meta.env.VITE_PORTAL_URL ?? '',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL ?? 'enquiries@olaolabinjo.com',
  formspreeFormId: import.meta.env.VITE_FORMSPREE_FORM_ID ?? '',
  plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN ?? '',
  plausibleScript:
    import.meta.env.VITE_PLAUSIBLE_SCRIPT ?? 'https://plausible.io/js/script.js',
  gscVerification: import.meta.env.VITE_GSC_VERIFICATION ?? '',
  /** Prefer PNG for social platforms; SVG fallback during local dev */
  ogImage: '/og-image.png',
  ogImageFallback: '/og-image.svg',
}

export const routeMeta: Record<string, { title: string; description: string }> = {
  home: {
    title: brand.name,
    description: brand.description,
  },
  'family-office': {
    title: 'The Family Office',
    description:
      'Purpose, vision, values, history, and legacy of the Ola Olabinjo Family Office.',
  },
  governance: {
    title: 'Governance',
    description:
      'Board-led oversight, committee structure, policies, and three lines of defence.',
  },
  'wealth-stewardship': {
    title: 'Wealth Stewardship',
    description:
      'Investment governance, asset oversight, treasury, property, and performance reporting.',
  },
  legacy: {
    title: 'Legacy & Continuity',
    description:
      'Succession framework, family constitution, and next-generation development.',
  },
  philanthropy: {
    title: 'Philanthropy',
    description:
      'Strategic giving through the Ola Olabinjo Foundation and community impact initiatives.',
  },
  contact: {
    title: 'Contact & Engagement',
    description:
      'Secure correspondence for professional enquiries, adviser engagement, and partnerships.',
  },
  'adviser-engagement': {
    title: 'Adviser & Institutional Engagement',
    description:
      'How professional counterparties — private banks, legal advisers, auditors, and investment partners — engage with the Ola Olabinjo Family Office.',
  },
  'media-kit': {
    title: 'Media Kit',
    description:
      'Official brand assets, institutional boilerplate, and usage guidelines for authorised media and professional communications.',
  },
  careers: {
    title: 'Careers',
    description:
      'Selective professional opportunities at the Ola Olabinjo Family Office — investment oversight, operations, governance, and legacy.',
  },
  search: {
    title: 'Search',
    description: 'Search pages, insights, and institutional documents on the Ola Olabinjo Family Office website.',
  },
  leadership: {
    title: 'Leadership',
    description:
      'Otunba Olasunkanmi Sakirudeen Olabinjo — Founder and Chairman of the Ola Olabinjo Family Office.',
  },
  'investment-philosophy': {
    title: 'Investment Philosophy',
    description:
      'Public summary of the Ola Olabinjo Family Office investment policy statement, objectives, and principles.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How the Ola Olabinjo Family Office handles information collected through this website.',
  },
  confidentiality: {
    title: 'Confidentiality Notice',
    description: 'Terms governing access to and use of information on this website.',
  },
  resources: {
    title: 'Document Centre',
    description:
      'Institutional publications including investment policy summary, governance overview, and Foundation stewardship documents.',
  },
  insights: {
    title: 'Insights',
    description:
      'Perspectives on wealth stewardship, governance excellence, and generational legacy from the Ola Olabinjo Family Office.',
  },
  'insight-article': {
    title: 'Insight',
    description: 'Institutional perspective from the Ola Olabinjo Family Office.',
  },
  document: {
    title: 'Publication',
    description: 'Institutional document from the Ola Olabinjo Family Office.',
  },
  'not-found': {
    title: 'Page Not Found',
    description: 'The requested page is not available on the Ola Olabinjo Family Office website.',
  },
}
