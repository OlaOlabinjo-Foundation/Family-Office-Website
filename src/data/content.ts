import { familyMotto, stewardshipPrinciple } from './approvedContent'

export interface NavItem {
  label: string
  path: string
  description?: string
}

export interface PillarSection {
  id: string
  title: string
  subtitle: string
  items: { title: string; description: string }[]
}

export const brand = {
  name: 'Ola Olabinjo Family Office',
  shortName: 'OOFO',
  tagline:
    'A Family Office Dedicated to Wealth Stewardship, Governance Excellence, and Generational Legacy.',
  description:
    'The Ola Olabinjo Family Office provides structured oversight of family wealth, strategic assets, governance, philanthropy, and succession to preserve value across generations.',
  motto: familyMotto,
  stewardshipPrinciple,
  established: '2026',
  chairman: 'Otunba Olasunkanmi Sakirudeen Olabinjo',
}

export const navigation: NavItem[] = [
  { label: 'The Family Office', path: '/family-office', description: 'Mission, vision, values — human driven' },
  { label: 'Leadership', path: '/leadership', description: 'Founder and Chairman' },
  { label: 'Governance', path: '/governance', description: 'Structure, policies, and oversight' },
  { label: 'Wealth Stewardship', path: '/wealth-stewardship', description: 'Investment and asset oversight' },
  {
    label: 'Investment Philosophy',
    path: '/investment-philosophy',
    description: 'Investment policy, objectives, and principles',
  },
  { label: 'Legacy & Continuity', path: '/legacy', description: 'Succession and family governance' },
  { label: 'Philanthropy', path: '/philanthropy', description: 'Foundation and strategic giving' },
  { label: 'Contact', path: '/contact', description: 'Secure and professional enquiries' },
]

export const footerLinks = [
  { label: 'Insights', path: '/insights' },
  { label: 'Document Centre', path: '/resources' },
  { label: 'Adviser Engagement', path: '/adviser-engagement' },
  { label: 'Media Kit', path: '/media-kit' },
  { label: 'Careers', path: '/careers' },
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Confidentiality Notice', path: '/confidentiality' },
]

export const principles = [
  { title: 'Legacy Before Luxury', description: 'Enduring value takes precedence over display.' },
  { title: 'Governance Before Marketing', description: 'Institutional rigour defines our presence.' },
  { title: 'Substance Before Aesthetics', description: 'Meaningful capability guides every expression.' },
  { title: 'Clarity Before Complexity', description: 'Complex matters, communicated with precision.' },
  { title: 'Timelessness Before Trends', description: 'Built for generations, not seasons.' },
  { title: 'Discretion Before Promotion', description: 'Privacy and restraint are foundational.' },
]

export const whatWeDo = [
  {
    title: 'Wealth Preservation',
    description:
      'Structured oversight of family assets, investments, and treasury to protect capital across market cycles and generations.',
  },
  {
    title: 'Governance Excellence',
    description:
      'Board-led decision architecture with defined committees, policies, and three lines of defence ensuring institutional accountability.',
  },
  {
    title: 'Strategic Asset Oversight',
    description:
      'Coordinated management of property portfolios, operating businesses, and strategic holdings with unified reporting.',
  },
  {
    title: 'Legacy & Succession',
    description:
      'Frameworks for family constitution, next-generation development, and values preservation ensuring continuity of purpose.',
  },
  {
    title: 'Philanthropic Stewardship',
    description:
      'Strategic giving through the Ola Olabinjo Foundation, aligned with community development and lasting social impact.',
  },
  {
    title: 'Private Portal Access',
    description:
      'Authorised family members and advisers access operational reporting through a secure external portal — separate from this public website.',
  },
]

export const governanceStructure = [
  { level: 1, title: 'Family Principals', role: 'Ultimate authority and values custodians' },
  { level: 2, title: 'Chairman', role: 'Strategic leadership and board direction' },
  { level: 3, title: 'Board of Trustees', role: 'Fiduciary oversight and policy approval' },
  { level: 4, title: 'Committees', role: 'Investment, Audit, Risk, and Succession' },
  { level: 5, title: 'Family Office Lead', role: 'Executive coordination and delivery' },
  { level: 6, title: 'Functional Leaders', role: 'Investment, Property, Treasury, Legal' },
  { level: 7, title: 'Operations', role: 'Day-to-day execution and reporting' },
]

export const threeLinesOfDefence = [
  {
    line: 'First Line',
    title: 'Management & Operations',
    description:
      'Family office teams and operating managers responsible for day-to-day asset management, execution, and control implementation.',
    color: 'forest',
  },
  {
    line: 'Second Line',
    title: 'Governance & Risk Oversight',
    description:
      'Board committees, risk function, and compliance frameworks providing independent oversight, policy enforcement, and monitoring.',
    color: 'gold',
  },
  {
    line: 'Third Line',
    title: 'Independent Assurance',
    description:
      'External auditors, independent advisers, and periodic reviews providing objective validation of controls and reporting integrity.',
    color: 'slate',
  },
]

export const wealthStewardshipModel = [
  {
    title: 'Investment Governance',
    description: 'Policy-driven allocation with board-approved mandates and manager selection.',
  },
  {
    title: 'Asset Oversight',
    description: 'Unified register and performance monitoring across all asset classes.',
  },
  {
    title: 'Treasury Oversight',
    description: 'Liquidity management, banking relationships, and capital structure.',
  },
  {
    title: 'Property Portfolio',
    description: 'Strategic property holdings with lifecycle and yield management.',
  },
  {
    title: 'Risk Oversight',
    description: 'Enterprise risk framework with defined appetite and escalation protocols.',
  },
  {
    title: 'Performance Reporting',
    description: 'Consolidated reporting to principals, trustees, and advisers on a defined cadence.',
  },
]

export const legacyItems = [
  { title: 'Succession Framework', description: 'Structured pathways for leadership transition across family and office roles.' },
  { title: 'Family Constitution', description: 'Documented principles, rights, and responsibilities governing family participation.' },
  { title: 'Next Generation Development', description: 'Education, mentorship, and gradual responsibility for emerging family leaders.' },
  { title: 'Values Preservation', description: 'Mechanisms to embed family values in governance, philanthropy, and daily decisions.' },
]

export const philanthropyAreas = [
  { title: 'Education Initiatives', description: 'Scholarships, school infrastructure, and youth development programmes.' },
  { title: 'Community Development', description: 'Local economic empowerment and sustainable community projects.' },
  { title: 'Healthcare Access', description: 'Medical outreach and health infrastructure in underserved communities.' },
  { title: 'Cultural Heritage', description: 'Preservation of African arts, traditions, and intellectual heritage.' },
]

export const chairmanMessage = {
  quote:
    'Our family office exists not merely to manage wealth, but to steward a legacy — one that honours our heritage, upholds the highest standards of governance, and creates enduring value for generations yet unborn.',
  attribution: 'Otunba Olasunkanmi Sakirudeen Olabinjo',
  title: 'Founder and Chairman',
}

export const familyOfficeContent: PillarSection = {
  id: 'family-office',
  title: 'The Family Office',
  subtitle: 'An institution built to preserve wealth, protect values, and enable continuity across generations.',
  items: [
    {
      title: 'Mission',
      description:
        'To provide unified stewardship of family wealth, strategic assets, and legacy interests — human driven at every level, through disciplined governance, family unity, and long-term thinking.',
    },
    {
      title: 'Vision',
      description:
        'A professionally governed African family office operating with global institutional standards, recognised for excellence in wealth preservation and generational continuity.',
    },
    {
      title: 'Values',
      description:
        'Integrity, discretion, stewardship, excellence, family unity, and a commitment to positive societal impact through structured philanthropy.',
    },
  ],
}

export const governanceContent: PillarSection = {
  id: 'governance',
  title: 'Governance',
  subtitle: 'Board-led oversight with defined structures, policies, and independent assurance.',
  items: [
    { title: 'Board of Trustees', description: 'A fiduciary board providing strategic direction and policy approval.' },
    { title: 'Governance Structure', description: 'Clear reporting lines from operations through functional leadership to the board.' },
    { title: 'Committee Structure', description: 'Investment, Audit, Risk, Succession, and Philanthropy committees with defined mandates.' },
    { title: 'Three Lines of Defence', description: 'A recognised risk governance model separating management, oversight, and independent assurance.' },
    { title: 'Governance Framework', description: 'Documented policies covering conflicts of interest, related party transactions, and ethical conduct.' },
    { title: 'Risk Management', description: 'Enterprise risk register with defined appetite, monitoring protocols, and board-level escalation.' },
    { title: 'Delegation of Authority', description: 'Tiered approval matrix ensuring appropriate sign-off for investments, expenditures, and commitments.' },
  ],
}

export const wealthContent: PillarSection = {
  id: 'wealth-stewardship',
  title: 'Wealth Stewardship',
  subtitle: 'Disciplined oversight of investments, assets, and treasury aligned to long-term preservation.',
  items: [
    { title: 'Investment Governance', description: 'Board-approved investment policy statement defining asset allocation, manager selection, and performance benchmarks.' },
    { title: 'Asset Oversight', description: 'Centralised asset register with classification, valuation, and performance tracking across all holdings.' },
    { title: 'Treasury Oversight', description: 'Cash management, banking relationships, debt structure, and liquidity planning across entities.' },
    { title: 'Property Portfolio Management', description: 'Strategic oversight of residential, commercial, and development properties with lifecycle planning.' },
    { title: 'Risk Oversight', description: 'Integrated risk monitoring covering market, credit, operational, and concentration exposures.' },
    { title: 'Performance Reporting', description: 'Consolidated performance reports with attribution analysis delivered to principals and trustees quarterly.' },
  ],
}

export const legacyContent: PillarSection = {
  id: 'legacy',
  title: 'Legacy & Continuity',
  subtitle: 'Frameworks ensuring family values and leadership endure across generations.',
  items: [
    { title: 'Succession Framework', description: 'Documented succession plans for key family and office roles with timelines, criteria, and development pathways.' },
    { title: 'Family Constitution', description: 'A governing document defining family membership, participation rights, dispute resolution, and shared values.' },
    { title: 'Next Generation Development', description: 'Structured programmes including financial education, board observer roles, and mentorship from senior family members.' },
    { title: 'Family Governance', description: 'Regular family assemblies, communication protocols, and forums for collective decision-making on shared matters.' },
    { title: 'Values Preservation', description: 'Mechanisms to embed core values in hiring, philanthropy, investment decisions, and family engagement.' },
    { title: 'Education Initiatives', description: 'Internal and external education programmes supporting financial literacy and responsible stewardship.' },
  ],
}

export const philanthropyContent: PillarSection = {
  id: 'philanthropy',
  title: 'Philanthropy',
  subtitle: 'Strategic giving through the Ola Olabinjo Foundation and aligned community initiatives.',
  items: [
    { title: 'Ola Olabinjo Foundation', description: 'The family\'s philanthropic vehicle channelling resources toward education, healthcare, and community development.' },
    { title: 'Impact Areas', description: 'Focused giving in education, healthcare access, community development, and cultural heritage preservation.' },
    { title: 'Strategic Giving', description: 'Multi-year commitments with measurable outcomes, partner due diligence, and impact reporting.' },
    { title: 'Community Development', description: 'Local initiatives supporting economic empowerment, infrastructure, and sustainable livelihoods.' },
  ],
}
