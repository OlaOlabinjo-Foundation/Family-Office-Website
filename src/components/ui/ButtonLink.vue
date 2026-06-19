<script setup lang="ts">
import { RouterLink } from 'vue-router'

withDefaults(
  defineProps<{
    to?: string
    variant?: 'primary' | 'outline' | 'ghost'
    external?: boolean
  }>(),
  { variant: 'primary' },
)
</script>

<template>
  <component
    :is="external ? 'a' : RouterLink"
    :to="external ? undefined : to"
    :href="external ? to : undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    class="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300"
    :class="{
      'bg-charcoal text-ivory hover:bg-ink-deep': variant === 'primary',
      'border border-charcoal/20 text-charcoal hover:border-gold hover:text-gold-muted':
        variant === 'outline',
      'text-gold-light hover:text-ivory': variant === 'ghost',
    }"
  >
    <slot />
  </component>
</template>
