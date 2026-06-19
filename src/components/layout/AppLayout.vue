<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'
import Breadcrumbs from './Breadcrumbs.vue'
import { useBreadcrumbs } from '@/composables/useBreadcrumbsState'

const { showBreadcrumbs } = useBreadcrumbs()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <AppHeader />
    <Breadcrumbs v-if="showBreadcrumbs" />
    <main id="main-content" class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
