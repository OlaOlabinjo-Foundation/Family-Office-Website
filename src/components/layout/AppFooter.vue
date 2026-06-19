<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { brand, navigation, footerLinks } from '@/data/content'
import BrandMark from '@/components/brand/BrandMark.vue'
import { site } from '@/config/site'
import { usePortal } from '@/composables/usePortal'
import { useI18n } from '@/composables/useI18n'

const { portalUrl, hasPortalLink } = usePortal()
const { navLabel, footerLabel, tNow } = useI18n()
</script>

<template>
  <footer class="border-t border-border bg-ink text-ivory/85">
    <div class="container-wide section-padding">
      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div class="lg:col-span-1">
          <BrandMark variant="formal-dark" />
          <p class="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            {{ tNow('brand.description', brand.description) }}
          </p>
        </div>

        <div>
          <h2 class="section-label text-gold-light/70">{{ tNow('footer.navigation', 'Navigation') }}</h2>
          <ul class="mt-5 space-y-3">
            <li v-for="item in navigation" :key="item.path">
              <RouterLink
                :to="item.path"
                class="text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                {{ navLabel(item.path, item.label) }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="section-label text-gold-light/70">{{ tNow('footer.resources', 'Resources') }}</h2>
          <ul class="mt-5 space-y-3">
            <li v-for="item in footerLinks" :key="item.path">
              <RouterLink
                :to="item.path"
                class="text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                {{ footerLabel(item.path, item.label) }}
              </RouterLink>
            </li>
            <li v-if="hasPortalLink">
              <a
                :href="portalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                {{ tNow('footer.portal', 'Family Office Portal') }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="section-label text-gold-light/70">{{ tNow('footer.engagement', 'Engagement') }}</h2>
          <p class="mt-5 text-sm leading-relaxed text-ivory/60">
            {{ tNow('footer.engagementText', 'For professional enquiries, adviser engagement, and partnership opportunities.') }}
          </p>
          <RouterLink
            to="/contact"
            class="mt-4 inline-block text-sm font-medium text-gold-light transition-colors hover:text-ivory"
          >
            {{ tNow('footer.secureContact', 'Secure Contact') }} →
          </RouterLink>
          <a
            v-if="hasPortalLink"
            :href="portalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 block text-sm font-medium text-gold-light transition-colors hover:text-ivory"
          >
            {{ tNow('footer.portal', 'Family Office Portal') }} →
          </a>
          <a
            :href="site.foundationUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 block text-sm text-ivory/60 transition-colors hover:text-ivory"
          >
            {{ tNow('footer.foundation', 'Ola Olabinjo Foundation') }} →
          </a>
        </div>
      </div>

      <div
        class="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-8 sm:flex-row sm:items-center"
      >
        <p class="text-xs text-ivory/40">
          © {{ new Date().getFullYear() }} {{ brand.name }}. {{ tNow('footer.rights', 'All rights reserved.') }}
        </p>
        <p class="text-xs text-ivory/40">
          {{ tNow('footer.confidential', 'Confidential — For authorised recipients only.') }}
        </p>
      </div>
    </div>
  </footer>
</template>
