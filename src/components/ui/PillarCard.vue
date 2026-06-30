<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  title: string
  description: string
  to?: string
  id?: string
}>()
</script>

<template>
  <component
    :is="to ? RouterLink : 'div'"
    :id="id"
    :to="to"
    class="board-card group block scroll-mt-32 rounded-sm p-6 md:p-8"
    :class="to ? 'cursor-pointer' : ''"
  >
    <h3 class="heading-subsection text-charcoal transition-colors group-hover:text-forest">
      {{ title }}
    </h3>
    <p class="body-text mt-3">{{ description }}</p>
    <span
      v-if="to"
      class="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gold-muted transition-colors group-hover:text-forest"
    >
      Learn more
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
        class="transition-transform group-hover:translate-x-1"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  </component>
</template>
