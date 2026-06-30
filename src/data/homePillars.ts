export interface HomePillar {
  id: string
  title: string
  subtitle: string
  path: string
}

export const homePillars: HomePillar[] = [
  {
    id: 'family-office',
    title: 'The Family Office',
    subtitle: 'Mission, vision, principles, and the institutional operating model.',
    path: '/family-office',
  },
  {
    id: 'governance',
    title: 'Governance',
    subtitle: 'Board-led architecture, committees, and three lines of defence.',
    path: '/governance',
  },
  {
    id: 'wealth',
    title: 'Wealth Stewardship',
    subtitle: 'Investment discipline, asset oversight, and long-term preservation.',
    path: '/wealth-stewardship',
  },
  {
    id: 'philanthropy',
    title: 'Philanthropy',
    subtitle: 'Foundation impact, strategic giving, and community legacy.',
    path: '/philanthropy',
  },
]
