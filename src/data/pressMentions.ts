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
    title: 'Carbon Credit Qualifying Project',
    source: 'Energy & Infrastructure',
    year: 'Industry milestone',
    description:
      'Helped raise US$750 million in structured financing for a gas conversion plant — recognised as the first carbon credit qualifying project in Nigeria.',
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
    title: 'Heritage Bank Plc — Executive Director',
    source: 'Financial services leadership',
    year: 'Career',
    description:
      'Former Executive Director overseeing key regional and business portfolios at Heritage Bank Plc.',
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
