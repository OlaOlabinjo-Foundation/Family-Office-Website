<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { buildBreadcrumbs } from '@/composables/useBreadcrumbs'

const route = useRoute()
const items = computed(() => buildBreadcrumbs(route))
</script>

<template>
  <nav aria-label="Breadcrumb" class="border-b border-border bg-ivory pt-[4.75rem]">
    <ol class="container-wide flex flex-wrap items-center gap-1 py-2.5 text-xs text-stone">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="flex items-center">
        <RouterLink
          v-if="item.path && index < items.length - 1"
          :to="item.path"
          class="transition-colors hover:text-charcoal"
        >
          {{ item.label }}
        </RouterLink>
        <span v-else class="text-charcoal" aria-current="page">{{ item.label }}</span>
        <span
          v-if="index < items.length - 1"
          class="mx-2 text-stone/50"
          aria-hidden="true"
        >
          /
        </span>
      </li>
    </ol>
  </nav>
</template>
