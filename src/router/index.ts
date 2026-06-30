import { createRouter, createWebHistory } from 'vue-router'
import { routeMeta } from '@/config/site'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (_to.hash) {
      return new Promise((resolve) => {
        requestAnimationFrame(() => {
          resolve({
            el: _to.hash,
            top: 96,
            behavior: 'smooth',
          })
        })
      })
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: routeMeta.home,
    },
    {
      path: '/family-office',
      name: 'family-office',
      component: () => import('@/views/FamilyOfficeView.vue'),
      meta: routeMeta['family-office'],
    },
    {
      path: '/leadership',
      name: 'leadership',
      component: () => import('@/views/LeadershipView.vue'),
      meta: routeMeta.leadership,
    },
    {
      path: '/governance',
      name: 'governance',
      component: () => import('@/views/GovernanceView.vue'),
      meta: routeMeta.governance,
    },
    {
      path: '/wealth-stewardship',
      name: 'wealth-stewardship',
      component: () => import('@/views/WealthStewardshipView.vue'),
      meta: routeMeta['wealth-stewardship'],
    },
    {
      path: '/investment-philosophy',
      name: 'investment-philosophy',
      component: () => import('@/views/InvestmentPhilosophyView.vue'),
      meta: routeMeta['investment-philosophy'],
    },
    {
      path: '/legacy',
      name: 'legacy',
      component: () => import('@/views/LegacyView.vue'),
      meta: routeMeta.legacy,
    },
    {
      path: '/philanthropy',
      name: 'philanthropy',
      component: () => import('@/views/PhilanthropyView.vue'),
      meta: routeMeta.philanthropy,
    },
    {
      path: '/resources',
      name: 'resources',
      component: () => import('@/views/ResourcesView.vue'),
      meta: routeMeta.resources,
    },
    {
      path: '/resources/:slug',
      name: 'document',
      component: () => import('@/views/DocumentView.vue'),
      meta: routeMeta.document,
    },
    {
      path: '/insights',
      name: 'insights',
      component: () => import('@/views/InsightsView.vue'),
      meta: routeMeta.insights,
    },
    {
      path: '/insights/:slug',
      name: 'insight-article',
      component: () => import('@/views/InsightArticleView.vue'),
      meta: routeMeta['insight-article'],
    },
    {
      path: '/adviser-engagement',
      name: 'adviser-engagement',
      component: () => import('@/views/AdviserEngagementView.vue'),
      meta: routeMeta['adviser-engagement'],
    },
    {
      path: '/media-kit',
      name: 'media-kit',
      component: () => import('@/views/MediaKitView.vue'),
      meta: routeMeta['media-kit'],
    },
    {
      path: '/careers',
      name: 'careers',
      component: () => import('@/views/CareersView.vue'),
      meta: routeMeta.careers,
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('@/views/SearchView.vue'),
      meta: routeMeta.search,
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
      meta: routeMeta.contact,
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/PrivacyPolicyView.vue'),
      meta: routeMeta.privacy,
    },
    {
      path: '/confidentiality',
      name: 'confidentiality',
      component: () => import('@/views/ConfidentialityView.vue'),
      meta: routeMeta.confidentiality,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: routeMeta['not-found'],
    },
  ],
})

export default router
