<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { assets, imageAlt } from '@/config/assets'

defineProps<{
  caption?: string
}>()

const portraits = [
  { src: assets.chairmanStanding, alt: `${imageAlt.chairmanPortrait} — standing portrait` },
  { src: assets.chairmanRoyals, alt: `${imageAlt.chairmanPortrait} — formal portrait` },
  { src: assets.chairmanCreamSitting, alt: `${imageAlt.chairmanPortrait} — seated portrait` },
]

const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % portraits.length
  }, 5500)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <figure class="group">
    <div class="relative aspect-[3/4] overflow-hidden rounded-sm bg-charcoal/5">
      <div
        class="pointer-events-none absolute inset-0 z-20 border border-gold/20 transition-colors duration-500 group-hover:border-gold/40"
        aria-hidden="true"
      />

      <img
        v-for="(portrait, index) in portraits"
        :key="portrait.src"
        :src="portrait.src"
        :alt="portrait.alt"
        class="absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-in-out"
        :class="
          index === activeIndex
            ? 'z-10 scale-100 opacity-100'
            : 'z-0 scale-[1.03] opacity-0'
        "
        :loading="index === 0 ? 'eager' : 'lazy'"
        decoding="async"
      />

      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-charcoal/35 to-transparent"
        aria-hidden="true"
      />
    </div>

    <figcaption v-if="caption" class="mt-3 text-xs uppercase tracking-[0.15em] text-stone">
      {{ caption }}
    </figcaption>

    <div
      class="mt-4 flex justify-center gap-2"
      role="tablist"
      aria-label="Chairman portrait gallery"
    >
      <button
        v-for="(portrait, index) in portraits"
        :key="`dot-${portrait.src}`"
        type="button"
        role="tab"
        class="h-1.5 rounded-full transition-all duration-500"
        :class="
          index === activeIndex
            ? 'w-8 bg-gold-muted'
            : 'w-1.5 bg-stone/40 hover:bg-stone/70'
        "
        :aria-selected="index === activeIndex"
        :aria-label="`Show portrait ${index + 1} of ${portraits.length}`"
        @click="activeIndex = index"
      />
    </div>
  </figure>
</template>
