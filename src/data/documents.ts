export interface InstitutionalDocument {
  id: string
  title: string
  description: string
  category: 'Investment' | 'Governance' | 'Philanthropy' | 'Leadership'
  path: string
  pages?: number
  updated: string
}

export const institutionalDocuments: InstitutionalDocument[] = [
  {
    id: 'chairman-letter-2027',
    title: "Chairman's Letter 2027 (Template)",
    description:
      'Draft annual letter template for Chairman review — published when approved for the public document centre.',
    category: 'Leadership',
    path: '/resources/chairman-letter-2027',
    pages: 3,
    updated: 'January 2027',
  },
  {
    id: 'chairman-letter-2026',
    title: "Chairman's Letter 2026",
    description:
      'Founding letter from the Chairman on institutional transition, stewardship commitment, and the Family Office vision for 2026 and beyond.',
    category: 'Leadership',
    path: '/resources/chairman-letter-2026',
    pages: 3,
    updated: 'June 2026',
  },
  {
    id: 'investment-policy-summary',
    title: 'Investment Policy Summary',
    description:
      'Public summary of investment philosophy, objectives, principles, asset classes, and governance framework.',
    category: 'Investment',
    path: '/resources/investment-policy-summary',
    pages: 6,
    updated: 'June 2026',
  },
  {
    id: 'governance-overview',
    title: 'Governance Framework Overview',
    description:
      'Overview of board structure, committees, three lines of defence, and leadership accountability.',
    category: 'Governance',
    path: '/resources/governance-overview',
    pages: 5,
    updated: 'June 2026',
  },
  {
    id: 'foundation-impact-summary',
    title: 'Foundation Impact Summary',
    description:
      'Public summary of philanthropic allocation, impact focus areas, stewardship commitments, and Foundation contact for grant and partnership enquiries.',
    category: 'Philanthropy',
    path: '/resources/foundation-impact-summary',
    pages: 3,
    updated: 'June 2026',
  },
  {
    id: 'foundation-overview',
    title: 'Foundation & Philanthropy Overview',
    description:
      'Relationship between the Family Office and the Ola Olabinjo Foundation, including stewardship and impact objectives.',
    category: 'Philanthropy',
    path: '/resources/foundation-overview',
    pages: 4,
    updated: 'June 2026',
  },
]
