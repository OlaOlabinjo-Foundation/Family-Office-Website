<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { navigation } from '@/data/content'
import BrandMark from '@/components/brand/BrandMark.vue'
import LocaleToggle from '@/components/layout/LocaleToggle.vue'
import { usePortal } from '@/composables/usePortal'
import { useI18n } from '@/composables/useI18n'

const route = useRoute()
const { navLabel, tNow } = useI18n()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const { portalUrl, hasPortalLink } = usePortal()

const isLightHeader = computed(() => isScrolled.value || route.path !== '/')
const isHomeHero = computed(() => route.path === '/' && !isLightHeader.value)

const logoVariant = computed(() => {
  if (isHomeHero.value) return 'icon' as const
  return 'horizontal-light' as const
})

function handleScroll() {
  isScrolled.value = window.scrollY > 40
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="
      isLightHeader
        ? 'bg-ivory/95 backdrop-blur-md border-b border-border shadow-sm'
        : 'bg-transparent'
    "
  >
    <div class="container-wide flex items-center justify-between py-4">
      <RouterLink
        to="/"
        class="group flex items-center"
        aria-label="Ola Olabinjo Family Office — Home"
        @click="closeMobileMenu"
      >
        <span
          class="inline-flex items-center transition-all duration-300"
          :class="isHomeHero ? 'h-10 sm:h-11 md:h-12' : ''"
        >
          <BrandMark :variant="logoVariant" />
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
        <RouterLink
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="relative text-[0.8125rem] font-medium tracking-wide transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
          :class="
            route.path === item.path
              ? isLightHeader
                ? 'text-charcoal after:w-full'
                : 'text-ivory after:w-full'
              : isLightHeader
                ? 'text-slate-light hover:text-charcoal'
                : 'text-ivory/70 hover:text-ivory'
          "
        >
          {{ navLabel(item.path, item.label) }}
        </RouterLink>
        <RouterLink
          to="/search"
          class="relative text-[0.8125rem] font-medium tracking-wide transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
          :class="
            route.path === '/search'
              ? isLightHeader
                ? 'text-charcoal after:w-full'
                : 'text-ivory after:w-full'
              : isLightHeader
                ? 'text-slate-light hover:text-charcoal'
                : 'text-ivory/70 hover:text-ivory'
          "
          aria-label="Search website"
        >
          {{ tNow('nav.search', 'Search') }}
        </RouterLink>
        <a
          v-if="hasPortalLink"
          :href="portalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="relative text-[0.8125rem] font-medium tracking-wide transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
          :class="
            isLightHeader
              ? 'text-slate-light hover:text-charcoal'
              : 'text-ivory/70 hover:text-ivory'
          "
        >
          {{ tNow('nav.portal', 'Portal') }}
        </a>
        <LocaleToggle :inverted="!isLightHeader" />
      </nav>

      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center lg:hidden"
        :class="isLightHeader ? 'text-charcoal' : 'text-ivory'"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <svg
          v-if="!isMobileMenuOpen"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <nav
      id="mobile-menu"
      class="border-t border-border bg-ivory lg:hidden"
      :class="isMobileMenuOpen ? 'block' : 'hidden'"
      aria-label="Mobile navigation"
    >
      <div class="container-wide flex flex-col gap-1 py-4">
        <RouterLink
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="rounded px-2 py-3 text-sm font-medium text-slate-light transition-colors hover:bg-ivory-dark hover:text-charcoal"
          :class="{ 'text-charcoal bg-ivory-dark': route.path === item.path }"
          @click="closeMobileMenu"
        >
          {{ navLabel(item.path, item.label) }}
        </RouterLink>
        <RouterLink
          to="/search"
          class="rounded px-2 py-3 text-sm font-medium text-slate-light transition-colors hover:bg-ivory-dark hover:text-charcoal"
          :class="{ 'text-charcoal bg-ivory-dark': route.path === '/search' }"
          @click="closeMobileMenu"
        >
          {{ tNow('nav.search', 'Search') }}
        </RouterLink>
        <a
          v-if="hasPortalLink"
          :href="portalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded px-2 py-3 text-sm font-medium text-slate-light transition-colors hover:bg-ivory-dark hover:text-charcoal"
          @click="closeMobileMenu"
        >
          {{ tNow('footer.portal', 'Family Office Portal') }}
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
:deep(.brand-mark-icon) {
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.25));
}
</style>
