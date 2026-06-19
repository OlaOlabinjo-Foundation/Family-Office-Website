/** CRM-style routing metadata for contact enquiries */
export interface EnquiryRoute {
  value: string
  label: string
  department: string
  responseWindow: string
  description: string
}

export const enquiryRoutes: EnquiryRoute[] = [
  {
    value: 'professional',
    label: 'Professional Enquiry',
    department: 'Family Office — General Correspondence',
    responseWindow: '5 business days',
    description: 'General institutional correspondence and professional introductions.',
  },
  {
    value: 'partnership',
    label: 'Partnership Opportunity',
    department: 'Family Office — Strategic Partnerships',
    responseWindow: '7 business days',
    description: 'Structured partnership, co-investment, and institutional collaboration enquiries.',
  },
  {
    value: 'adviser',
    label: 'Adviser Engagement',
    department: 'Institutional Relations',
    responseWindow: '5 business days',
    description: 'Private banks, legal advisers, auditors, and investment counterparties.',
  },
  {
    value: 'careers',
    label: 'Careers & Talent',
    department: 'People & Talent',
    responseWindow: '10 business days',
    description: 'Expressions of interest for Family Office and governance roles.',
  },
  {
    value: 'other',
    label: 'Other',
    department: 'Family Office — Review Queue',
    responseWindow: '5 business days',
    description: 'Enquiries reviewed and routed to the appropriate team.',
  },
]

export function getEnquiryRoute(value: string): EnquiryRoute | undefined {
  return enquiryRoutes.find((route) => route.value === value)
}
