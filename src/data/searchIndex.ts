import { navigation } from './content'
import { institutionalDocuments } from './documents'
import { insightArticles } from './insights'

export interface SearchEntry {
  title: string
  description: string
  path: string
  category: 'Page' | 'Insight' | 'Document'
  keywords: string[]
}

const pageEntries: SearchEntry[] = [
  ...navigation.map((item) => ({
    title: item.label,
    description: item.description ?? '',
    path: item.path,
    category: 'Page' as const,
    keywords: [item.label.toLowerCase()],
  })),
  {
    title: 'Insights',
    description: 'Perspectives on wealth stewardship, governance, and legacy.',
    path: '/insights',
    category: 'Page',
    keywords: ['thought leadership', 'articles', 'essays', 'perspectives'],
  },
  {
    title: 'Document Centre',
    description: 'Institutional publications and printable summaries.',
    path: '/resources',
    category: 'Page',
    keywords: ['publications', 'documents', 'pdf', 'downloads'],
  },
  {
    title: 'Adviser Engagement',
    description: 'How professional counterparties engage with the Family Office.',
    path: '/adviser-engagement',
    category: 'Page',
    keywords: ['banks', 'lawyers', 'auditors', 'institutional'],
  },
  {
    title: 'Media Kit',
    description: 'Brand assets and institutional boilerplate for authorised media.',
    path: '/media-kit',
    category: 'Page',
    keywords: ['press', 'logo', 'brand', 'media'],
  },
  {
    title: 'Careers',
    description: 'Selective professional opportunities at the Ola Olabinjo Family Office.',
    path: '/careers',
    category: 'Page',
    keywords: ['jobs', 'employment', 'roles', 'talent'],
  },
  {
    title: 'Search',
    description: 'Search pages, insights, and institutional documents.',
    path: '/search',
    category: 'Page',
    keywords: ['find', 'lookup'],
  },
  {
    title: 'Strategic Investment Focus',
    description: 'Asset class mandate, sector focus, and geographic investment orientation.',
    path: '/investment-philosophy#investment-focus-heading',
    category: 'Page',
    keywords: [
      'investment',
      'asset class',
      'sector',
      'energy',
      'infrastructure',
      'real estate',
      'mandate',
      'geography',
    ],
  },
]

export const searchIndex: SearchEntry[] = [
  ...pageEntries,
  ...institutionalDocuments.map((doc) => ({
    title: doc.title,
    description: doc.description,
    path: doc.path,
    category: 'Document' as const,
    keywords: [doc.category.toLowerCase(), 'publication', 'document', 'pdf'],
  })),
  ...insightArticles.map((article) => ({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    category: 'Insight' as const,
    keywords: [article.category.toLowerCase(), article.subtitle.toLowerCase()],
  })),
]

export function searchSite(query: string, limit = 12): SearchEntry[] {
  const q = query.trim().toLowerCase()
  if (!q || q.length < 2) return []

  return searchIndex
    .map((entry) => {
      const haystack = [
        entry.title,
        entry.description,
        entry.category,
        ...entry.keywords,
      ]
        .join(' ')
        .toLowerCase()

      const titleMatch = entry.title.toLowerCase().includes(q)
      const score =
        (titleMatch ? 4 : 0) +
        (entry.description.toLowerCase().includes(q) ? 2 : 0) +
        (haystack.includes(q) ? 1 : 0)

      return { entry, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry)
}
