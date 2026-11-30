export interface RecognitionItem {
  title: string
  description: string
}

export interface RecognitionCategory {
  title: string
  items: RecognitionItem[]
}

/** Curated third-party validation — boards, credentials, and career milestones */
export const recognitionCategories: RecognitionCategory[] = [
  {
    title: 'Board & Advisory Appointments',
    items: [
      {
        title: 'Treten Networks',
        description: 'Chairman — cybersecurity and telecoms infrastructure across Africa and the United Kingdom',
      },
      {
        title: 'Imoniyame Holdings',
        description: 'Chairman — rubber processing and export',
      },
      {
        title: 'Commonwealth Enterprise and Investment Council (CWEIC)',
        description: 'Member, Global Advisory Council (2026)',
      },
      {
        title: 'Tulcan Energy',
        description:
          'Non-Executive Director — oil exploration company with offices across Africa, the Middle East, and Europe',
      },
      {
        title: 'Harvestfield Limited',
        description:
          'Board member — agrochemicals',
      },
      {
        title: 'Fatgbems Petroleum',
        description: 'Non-Executive Director — downstream oil and gas',
      },
      {
        title: 'Presidential Advisory Council on Code Red',
        description: 'Member — environmental sustainability initiatives',
      },
      {
        title: 'IHS Towers',
        description: 'Former Non-Executive Director',
      },
      {
        title: 'MainOne Cable Company',
        description: 'Former Alternate Director',
      },
      {
        title: 'Afreximbank',
        description: 'Former member, Board Reconciliation Committee',
      },
    ],
  },
  {
    title: 'Professional Credentials',
    items: [
      {
        title: 'Chartered Institute of Bankers (England & Wales)',
        description: 'Associate',
      },
      {
        title: 'Chartered Institute of Bankers of Nigeria',
        description: 'Fellow',
      },
      {
        title: 'Institute of Credit Administration',
        description: 'Fellow',
      },
      {
        title: 'Institute of Directors, London',
        description: 'Member',
      },
    ],
  },
  {
    title: 'Executive Education',
    items: [
      {
        title: 'Kellogg School of Management',
        description: 'Leadership and corporate governance programmes',
      },
      {
        title: 'The Wharton School',
        description: 'Executive education',
      },
    ],
  },
  {
    title: 'Notable Career Milestones',
    items: [
      {
        title: 'US$50 Million Gas Conversion Plant',
        description:
          'Structured financing for the first carbon credit qualifying project in Nigeria',
      },
      {
        title: 'MainOne Take-off Funding',
        description:
          "Led the team that structured the take-off funding for Nigeria's first privately owned submarine cable",
      },
      {
        title: 'Heritage Bank',
        description: 'Former Executive Director — Abuja and Northern Region; Lagos, South-West and Corporate Banking',
      },
      {
        title: 'Skystone Finance Company Limited',
        description: 'Founder, Managing Director and CEO — CBN-licensed finance company, founded 2017',
      },
    ],
  },
]
