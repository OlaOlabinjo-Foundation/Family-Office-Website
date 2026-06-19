<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { homePillars } from '@/data/homePillars'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="pillars-gateway-heading">
    <div class="container-wide">
      <div class="reveal-hidden mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
        <div class="max-w-xl">
          <p class="section-label">Explore</p>
          <div class="gold-line mt-4" />
          <h2 id="pillars-gateway-heading" class="heading-section mt-6 text-charcoal">
            Four pillars of the institution
          </h2>
        </div>
        <p class="max-w-md text-sm leading-relaxed text-slate-light md:text-right">
          A curated entry point into how the Ola Olabinjo Family Office governs wealth, family,
          and impact.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <RouterLink
          v-for="pillar in homePillars"
          :key="pillar.id"
          :to="pillar.path"
          class="pillar-gateway-card reveal-hidden group relative flex min-h-[220px] flex-col rounded-sm border border-border bg-white/70 p-6 backdrop-blur-sm md:min-h-[240px] md:p-8"
        >
          <span class="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-gold-muted">
            {{ pillar.index }}
          </span>
          <h3 class="heading-subsection mt-4 text-charcoal transition-colors group-hover:text-forest">
            {{ pillar.title }}
          </h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-light">
            {{ pillar.subtitle }}
          </p>
          <span
            class="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted transition-all group-hover:gap-3 group-hover:text-forest"
          >
            Explore
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pillar-gateway-card {
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.45s ease,
    border-color 0.45s ease;
}

.pillar-gateway-card:hover {
  transform: translateY(-6px);
  border-color: rgba(196, 165, 116, 0.45);
  box-shadow: 0 20px 48px rgba(26, 26, 31, 0.08);
}

.pillar-gateway-card:focus-visible {
  outline: 2px solid var(--color-gold);
  outline-offset: 3px;
}
</style>
