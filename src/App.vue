<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'
import { useLenis, useHashScroll } from '@/composables/useMotion'
import { useSeo } from '@/composables/useSeo'
import { useAnalytics } from '@/composables/useAnalytics'

useLenis()
useHashScroll()
useSeo()
useAnalytics()
</script>

<template>
  <AppLayout>
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </AppLayout>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.45s ease,
    transform 0.45s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: opacity 0.15s ease;
  }

  .page-enter-from,
  .page-leave-to {
    transform: none;
  }
}
</style>
