export interface HomePillar {
  id: string
  index: string
  title: string
  subtitle: string
  path: string
}

export const homePillars: HomePillar[] = [
  {
    id: 'family-office',
    index: '01',
    title: 'The Family Office',
    subtitle: 'Mission, vision, and values — human driven institutional stewardship.',
    path: '/family-office',
  },
  {
    id: 'governance',
    index: '02',
    title: 'Governance',
    subtitle: 'Board-led architecture, committees, and three lines of defence.',
    path: '/governance',
  },
  {
    id: 'wealth',
    index: '03',
    title: 'Wealth Stewardship',
    subtitle: 'Investment discipline, asset oversight, and long-term preservation.',
    path: '/wealth-stewardship',
  },
  {
    id: 'philanthropy',
    index: '04',
    title: 'Philanthropy',
    subtitle: 'Foundation impact, strategic giving, and community legacy.',
    path: '/philanthropy',
  },
]
