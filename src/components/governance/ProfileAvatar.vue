<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
  photo?: string
  category?: string
}>()

const initials = computed(() => {
  const parts = props.name.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase()
  }
  return (parts[0]?.[0] ?? '?').toUpperCase()
})

const accentClass = computed(() => {
  switch (props.category) {
    case 'Chairman':
      return 'border-gold/50 bg-charcoal text-gold-light'
    case 'Executive':
      return 'border-forest/40 bg-forest/10 text-forest'
    case 'Committee':
      return 'border-gold-muted/40 bg-ivory-dark text-gold-muted'
    default:
      return 'border-border bg-ivory-dark/80 text-gold-muted'
  }
})
</script>

<template>
  <div
    class="relative mb-5 h-16 w-16 shrink-0 overflow-hidden rounded-full border-2"
    :class="accentClass"
  >
    <img
      v-if="photo"
      :src="photo"
      :alt="`${name} portrait`"
      class="h-full w-full object-cover"
      loading="lazy"
      @error="($event.target as HTMLImageElement).style.display = 'none'"
    />
    <span
      class="flex h-full w-full items-center justify-center font-serif text-xl"
      :class="photo ? 'absolute inset-0 -z-10' : ''"
      aria-hidden="true"
    >
      {{ initials }}
    </span>
  </div>
</template>
