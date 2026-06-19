import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { brand } from '@/data/content'
import { site } from '@/config/site'
import { getInsightBySlug } from '@/data/insights'
import { institutionalDocuments } from '@/data/documents'
import { buildBreadcrumbs } from '@/composables/useBreadcrumbs'

const STRUCTURED_DATA_ID = 'dynamic-structured-data'

function setMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attribute}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(url: string) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', url)
}

function resolvePageMeta(routeName: string | symbol | null | undefined, slug: string | string[]) {
  const slugValue = Array.isArray(slug) ? slug[0] : slug

  if (routeName === 'insight-article' && slugValue) {
    const article = getInsightBySlug(slugValue)
    if (article) {
      return { title: article.title, description: article.excerpt, article }
    }
  }

  if (routeName === 'document' && slugValue) {
    const document = institutionalDocuments.find((doc) => doc.id === slugValue)
    if (document) {
      return { title: document.title, description: document.description }
    }
  }

  return null
}

function setStructuredData(
  route: ReturnType<typeof useRoute>,
  url: string,
) {
  document.getElementById(STRUCTURED_DATA_ID)?.remove()

  const slugValue = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug
  const breadcrumbs = buildBreadcrumbs(route)
  const graph: Record<string, unknown>[] = []

  if (route.name === 'insight-article' && slugValue) {
    const article = getInsightBySlug(slugValue)
    if (article) {
      graph.push({
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        datePublished: '2026-06-01',
        author: {
          '@type': 'Organization',
          name: brand.name,
          url: site.url,
        },
        publisher: {
          '@type': 'Organization',
          name: brand.name,
          url: site.url,
        },
        mainEntityOfPage: url,
        inLanguage: 'en-GB',
      })
    }
  }

  if (breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        ...(item.path ? { item: `${site.url}${item.path}` } : {}),
      })),
    })
  }

  if (!graph.length) return

  const script = document.createElement('script')
  script.id = STRUCTURED_DATA_ID
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  })
  document.head.appendChild(script)
}

function setVerificationMeta(content: string) {
  if (!content) {
    document.querySelector('meta[name="google-site-verification"]')?.remove()
    return
  }
  setMeta('google-site-verification', content)
}

function setHreflang(url: string) {
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
  for (const code of ['en', 'fr', 'x-default'] as const) {
    const link = document.createElement('link')
    link.rel = 'alternate'
    link.hreflang = code
    link.href = url
    document.head.appendChild(link)
  }
}

export function useSeo() {
  const route = useRoute()

  watch(
    () => route.fullPath,
    () => {
      const dynamic = resolvePageMeta(route.name, route.params.slug)
      const title =
        dynamic?.title
          ? `${dynamic.title} | ${brand.shortName}`
          : route.meta.title && route.name !== 'home'
            ? `${route.meta.title} | ${brand.shortName}`
            : brand.name
      const description =
        dynamic?.description || (route.meta.description as string) || brand.description
      const url = `${site.url}${route.path}`

      document.title = title
      setMeta('description', description)
      setMeta('og:title', title, 'property')
      setMeta('og:description', description, 'property')
      setMeta('og:url', url, 'property')
      setMeta(
        'og:type',
        route.name === 'insight-article' ? 'article' : 'website',
        'property',
      )
      setMeta('og:image', `${site.url}${site.ogImage}`, 'property')
      setMeta('og:image:width', '1200', 'property')
      setMeta('og:image:height', '630', 'property')
      setMeta('og:image:alt', `${brand.name} — wealth stewardship, governance, and legacy`, 'property')
      setMeta('twitter:card', 'summary_large_image')
      setMeta('twitter:title', title)
      setMeta('twitter:description', description)
      setMeta('twitter:image', `${site.url}${site.ogImage}`)
      setCanonical(url)
      setHreflang(url)
      setMeta('og:locale', 'en_GB', 'property')
      setMeta('og:locale:alternate', 'fr_FR', 'property')
      setVerificationMeta(site.gscVerification)
      setStructuredData(route, url)
    },
    { immediate: true },
  )
}
