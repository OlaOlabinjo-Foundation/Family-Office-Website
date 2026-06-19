<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  title: string
  description: string
  to?: string
  index?: number
}>()
</script>

<template>
  <component
    :is="to ? RouterLink : 'div'"
    :to="to"
    class="board-card group block rounded-sm p-6 md:p-8"
    :class="to ? 'cursor-pointer' : ''"
  >
    <span v-if="index !== undefined" class="section-label text-stone">
      {{ String(index + 1).padStart(2, '0') }}
    </span>
    <h3 class="heading-subsection mt-3 text-charcoal transition-colors group-hover:text-forest">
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
