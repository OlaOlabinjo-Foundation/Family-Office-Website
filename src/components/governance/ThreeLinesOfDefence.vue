<script setup lang="ts">
import { threeLinesOfDefence } from '@/data/content'

const colorMap: Record<string, string> = {
  forest: 'border-forest/30 bg-forest/5',
  gold: 'border-gold/30 bg-gold/5',
  slate: 'border-slate/20 bg-slate/5',
}

const accentMap: Record<string, string> = {
  forest: 'text-forest',
  gold: 'text-gold-muted',
  slate: 'text-slate',
}
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-3" role="img" aria-label="Three lines of defence model">
    <article
      v-for="(line, index) in threeLinesOfDefence"
      :key="line.line"
      class="reveal-hidden rounded-sm border p-6 md:p-8"
      :class="colorMap[line.color]"
      :style="{ transitionDelay: `${index * 0.1}s` }"
    >
      <div class="flex items-center gap-3">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold"
          :class="[accentMap[line.color], colorMap[line.color]]"
        >
          {{ index + 1 }}
        </span>
        <p class="text-[0.625rem] font-semibold uppercase tracking-[0.2em]" :class="accentMap[line.color]">
          {{ line.line }}
        </p>
      </div>
      <h4 class="heading-subsection mt-5 text-charcoal">{{ line.title }}</h4>
      <p class="body-text mt-3">{{ line.description }}</p>
    </article>
  </div>
</template>
