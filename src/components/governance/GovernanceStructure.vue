<script setup lang="ts">
import { governanceStructure } from '@/data/content'
</script>

<template>
  <div class="relative" role="img" aria-label="Governance structure hierarchy">
    <div class="flex flex-col items-center gap-0">
      <template v-for="(node, index) in governanceStructure" :key="node.title">
        <div
          class="reveal-hidden w-full max-w-md rounded-sm border border-border bg-white/80 px-6 py-4 text-center transition-all duration-300 hover:border-gold/30"
        >
          <p class="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold-muted">
            Level {{ node.level }}
          </p>
          <h4 class="heading-subsection mt-1 text-charcoal">{{ node.title }}</h4>
          <p class="mt-1 text-sm text-stone">{{ node.role }}</p>
        </div>
        <div
          v-if="index < governanceStructure.length - 1"
          class="flex flex-col items-center py-1"
          aria-hidden="true"
        >
          <div class="h-6 w-px bg-gradient-to-b from-gold/40 to-gold/10" />
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" class="text-gold/40">
            <path d="M6 8L0 0h12L6 8z" fill="currentColor" />
          </svg>
        </div>
      </template>
    </div>
  </div>
</template>
