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
        title: 'Tulcan Energy',
        description:
          'Non-Executive Director — oil exploration company with offices across Africa, the Middle East, and Europe',
      },
      {
        title: 'Harvestfield Limited',
        description:
          'Board member — the largest agrochemical company in Sub-Saharan Africa',
      },
      {
        title: 'Fagbem Limited',
        description: 'Non-Executive Director — major downstream oil and gas company',
      },
      {
        title: 'Treten Networks',
        description: 'Director — cybersecurity across Africa and the United Kingdom',
      },
      {
        title: 'Presidential Advisory Council on Code Red',
        description: 'Member — environmental sustainability initiatives',
      },
      {
        title: 'IHS Towers',
        description: 'Former Non-Executive Director',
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
        title: 'US$750,000 Gas Conversion Plant',
        description:
          'Structured the first carbon credit qualifying gas conversion plant project in Nigeria',
      },
      {
        title: 'Heritage Bank Plc',
        description: 'Former Executive Director — regional and business portfolio oversight',
      },
      {
        title: 'Skystone Capital and Investment',
        description: 'Chief Executive Officer — Investment Banking and corporate finance',
      },
    ],
  },
]
