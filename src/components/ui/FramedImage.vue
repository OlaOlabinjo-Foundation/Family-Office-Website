<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  caption?: string
  aspect?: 'portrait' | 'landscape' | 'square'
  priority?: boolean
}>()
</script>

<template>
  <figure class="group">
    <div
      class="relative overflow-hidden rounded-sm bg-charcoal/5"
      :class="{
        'aspect-[3/4]': aspect === 'portrait' || !aspect,
        'aspect-[16/10]': aspect === 'landscape',
        'aspect-square': aspect === 'square',
      }"
    >
      <div
        class="pointer-events-none absolute inset-0 z-10 border border-gold/20 transition-colors duration-500 group-hover:border-gold/40"
        aria-hidden="true"
      />
      <img
        :src="src"
        :alt="alt"
        class="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        :loading="priority ? 'eager' : 'lazy'"
        decoding="async"
      />
    </div>
    <figcaption v-if="caption" class="mt-3 text-xs uppercase tracking-[0.15em] text-stone">
      {{ caption }}
    </figcaption>
  </figure>
</template>
