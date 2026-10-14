export interface PageHeroHighlight {
  label: string
  href?: string
}

export interface PageHeroContent {
  id: string
  eyebrow: string
  headline: string
  title: string
  description: string
  supportingText?: string
  highlights?: (string | PageHeroHighlight)[]
  layout?: 'centered' | 'split'
  image?: string
  imageAlt?: string
  imageAspect?: 'portrait' | 'landscape'
  imageCaption?: string
}

export const pageHeroes: Record<string, PageHeroContent> = {
  'family-office': {
    id: 'family-office',
    eyebrow: 'Institution',
    headline: 'The Ola Olabinjo Family Office',
    title: 'Mission, Vision & Principles',
    description:
      'An institution built to preserve wealth, protect values, and enable continuity across generations — founded on the entrepreneurial achievements of the Ola Olabinjo family.',
    supportingText:
      'Professional governance and stewardship — preserving wealth, protecting values, and supporting future generations.',
    highlights: [
      { label: 'Mission', href: '#mission' },
      { label: 'Vision', href: '#vision' },
      { label: 'Principles', href: '#principles' },
    ],
    layout: 'centered',
  },

  governance: {
    id: 'governance',
    eyebrow: 'Governance',
    headline: 'Ola Olabinjo Family Office',
    title: 'Governance',
    description:
      'Board-led oversight with defined structures, committees, policies, and independent assurance — ensuring institutional accountability at every level.',
    supportingText:
      'Investment, Audit, Risk, and Succession committees operate under defined charters with board-level reporting and three lines of defence.',
    highlights: [
      'Board of Trustees',
      'Committee structure',
      'Three lines of defence',
    ],
    layout: 'split',
    image: '/images/boardroom-visual.png',
    imageAlt: 'Boardroom governance session at the Ola Olabinjo Family Office',
    imageAspect: 'landscape',
    imageCaption: 'Board governance — Ola Olabinjo Family Office',
  },

  'wealth-stewardship': {
    id: 'wealth-stewardship',
    eyebrow: 'Stewardship',
    headline: 'Ola Olabinjo Family Office',
    title: 'Wealth Stewardship',
    description:
      'Disciplined oversight of investments, assets, treasury, and risk aligned to long-term preservation — governed by board-approved investment policy and consolidated reporting.',
    supportingText:
      'Investment governance, asset oversight, property portfolio management, treasury, and performance reporting coordinated under a single stewardship framework.',
    highlights: [
      'Investment governance',
      'Asset oversight',
      'Performance reporting',
    ],
    layout: 'centered',
  },

  legacy: {
    id: 'legacy',
    eyebrow: 'Continuity',
    headline: 'Ola Olabinjo Family Office',
    title: 'Legacy & Continuity',
    description:
      'Frameworks ensuring family values, leadership, and purpose endure across generations — including succession planning, family constitution, and next-generation development.',
    supportingText:
      'Structured programmes prepare emerging family leaders while preserving the principles that define the Ola Olabinjo legacy.',
    highlights: [
      'Succession framework',
      'Family constitution',
      'Values preservation',
    ],
    layout: 'centered',
  },

  philanthropy: {
    id: 'philanthropy',
    eyebrow: 'Philanthropy',
    headline: 'Ola Olabinjo Family Office',
    title: 'Philanthropy',
    description:
      'Strategic giving through the Ola Olabinjo Foundation — channelling resources toward education, healthcare, community development, and cultural heritage.',
    supportingText:
      'Philanthropic activity is governed with the same discipline applied to investment — defined impact areas and measurable outcomes.',
    highlights: [
      'Ola Olabinjo Foundation',
      'Education initiatives',
      'Community development',
    ],
    layout: 'centered',
  },

  contact: {
    id: 'contact',
    eyebrow: 'Engagement',
    headline: 'Ola Olabinjo Family Office',
    title: 'Contact & Engagement',
    description:
      'Secure correspondence for professional enquiries, adviser engagement, and partnership opportunities. All enquiries are treated with discretion.',
    supportingText:
      'For private banks, investment partners, legal advisers, auditors, and institutional professionals.',
    highlights: [
      'Secure contact',
      'Professional enquiries',
      'Partnership opportunities',
    ],
    layout: 'centered',
  },
}
