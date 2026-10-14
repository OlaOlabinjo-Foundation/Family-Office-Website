import { assets } from '@/config/assets'

export interface GovernanceProfile {
  id: string
  name: string
  role: string
  category: 'Chairman' | 'Trustee' | 'Executive' | 'Committee'
  summary: string
  link?: string
  /** Optional path under /images/profiles/ — replace with professional headshot when available */
  photo?: string
}

export const governanceProfiles: GovernanceProfile[] = [
  {
    id: 'chairman',
    name: 'Otunba Olasunkanmi Sakirudeen Olabinjo',
    role: 'Founder and Chairman',
    category: 'Chairman',
    summary:
      'Provides strategic leadership and ultimate governance authority for the Family Office, stewarding wealth, values, and legacy across generations.',
    link: '/leadership',
    photo: assets.chairmanPortrait,
  },
  {
    id: 'teniola',
    name: 'Teniola Olabinjo',
    role: 'Trustee · Family Governance & Succession Committee Lead',
    category: 'Trustee',
    summary:
      'Supports fiduciary oversight, family unity, succession readiness, and preservation of the family constitution and values.',
    photo: '/images/profiles/teniola-olabinjo.svg',
  },
  {
    id: 'eniola',
    name: 'Eniola Olabinjo',
    role: 'Trustee',
    category: 'Trustee',
    summary:
      'Contributes to board-level oversight of family affairs, governance policies, and long-term stewardship objectives.',
    photo: '/images/profiles/eniola-olabinjo.svg',
  },
  {
    id: 'folajimi',
    name: 'Folajimi Olabinjo',
    role: 'Trustee · Audit, Risk & Compliance Committee Lead',
    category: 'Trustee',
    summary:
      'Oversees enterprise risk, internal controls, compliance, and assurance activities across Family Office operations.',
    photo: '/images/profiles/folajimi-olabinjo.svg',
  },
  {
    id: 'oriyomi',
    name: 'Oriyomi Bernard',
    role: 'Chief Executive Officer, Family Office & Philanthropy',
    category: 'Executive',
    summary:
      'Leads Family Office operations, strategic implementation, investment coordination, Foundation management, and institutional reporting.',
    photo: '/images/profiles/oriyomi-bernard.jpeg',
  },
  {
    id: 'ayokunle',
    name: 'Ayokunle Ilesanmi',
    role: 'Investment Committee Lead',
    category: 'Committee',
    summary:
      'Provides oversight of portfolio strategy, asset allocation, investment opportunities, and alignment with the Investment Policy Statement.',
    photo: '/images/profiles/ayokunle-ilesanmi.png',
  },
  {
    id: 'ajibola-asolo',
    name: 'Dr Ajibola Asolo',
    role: 'Committee Member',
    category: 'Committee',
    summary:
      'A Nigerian lawyer and financial markets specialist who provides legal and governance support to the Family Office.',
    // TODO: Replace initials avatar with Dr Ajibola Asolo's headshot at /images/team/ajibola-asolo.jpg.
  },
]
