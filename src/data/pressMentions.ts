export interface PressMention {
  title: string
  source: string
  year: string
  description: string
  category: 'Board' | 'Career' | 'Philanthropy' | 'Industry'
}

/** Curated public recognition — third-party validation without media ticker */
export const pressMentions: PressMention[] = [
  {
    title: 'Skystone Finance Joins CWEIC Strategic Partner Network',
    source: 'Commonwealth Enterprise and Investment Council',
    year: '2026',
    description:
      'Appointed to the Global Advisory Council of the Commonwealth Enterprise and Investment Council as Skystone Finance became a Strategic Partner.',
    category: 'Board',
  },
  {
    title: '"We are ready for our next phase of growth"',
    source: 'Financial Nigeria',
    year: '2026',
    description:
      'Interview on Nigeria\'s policy and investment climate, SME finance, and turning macroeconomic stability into inclusive growth.',
    category: 'Career',
  },
  {
    title: '"Several small businesses I advised 20 years ago are big names now"',
    source: 'Financial Nigeria — Eminent Business Personality Series',
    year: '2023',
    description:
      'Interview on the resilience of Nigerian financial services, his career in banking, and the founding of Skystone.',
    category: 'Career',
  },
  {
    title: 'Carbon Credit Qualifying Project',
    source: 'Energy & Infrastructure',
    year: 'Industry milestone',
    description:
      'Structured financing for a US$50 million gas conversion plant — recognised as the first carbon credit qualifying project in Nigeria.',
    category: 'Industry',
  },
  {
    title: 'Presidential Advisory Council on Code Red',
    source: 'Environmental sustainability',
    year: 'Advisory appointment',
    description:
      'Member of the Presidential Advisory Council supporting environmental sustainability initiatives.',
    category: 'Board',
  },
  {
    title: 'Heritage Bank — Executive Director',
    source: 'Financial services leadership',
    year: 'Career',
    description:
      'Former Executive Director responsible for the Abuja and Northern Region, and later Lagos, South-West and Corporate Banking.',
    category: 'Career',
  },
  {
    title: 'Ola Olabinjo Foundation',
    source: 'Philanthropy & impact',
    year: '2026',
    description:
      'Independent charitable organisation advancing education, community development, healthcare, and cultural heritage across Nigeria and the United Kingdom.',
    category: 'Philanthropy',
  },
]
