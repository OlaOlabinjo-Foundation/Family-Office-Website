import type { RouteLocationNormalizedLoaded } from 'vue-router'
import { routeMeta } from '@/config/site'
import { getInsightBySlug } from '@/data/insights'
import { institutionalDocuments } from '@/data/documents'

export interface BreadcrumbItem {
  label: string
  path?: string
}

export function buildBreadcrumbs(route: RouteLocationNormalizedLoaded): BreadcrumbItem[] {
  if (route.name === 'home') return []

  const trail: BreadcrumbItem[] = [{ label: 'Home', path: '/' }]
  const name = route.name as string

  if (name === 'document') {
    const slug = route.params.slug as string
    const doc = institutionalDocuments.find((d) => d.id === slug)
    trail.push({ label: 'Document Centre', path: '/resources' })
    trail.push({ label: doc?.title ?? 'Publication' })
    return trail
  }

  if (name === 'insight-article') {
    const slug = route.params.slug as string
    const article = getInsightBySlug(slug)
    trail.push({ label: 'Insights', path: '/insights' })
    trail.push({ label: article?.title ?? 'Article' })
    return trail
  }

  if (name === 'search') {
    trail.push({ label: 'Search' })
    return trail
  }

  const meta = routeMeta[name]
  if (meta?.title) {
    trail.push({ label: meta.title })
  }

  return trail
}
