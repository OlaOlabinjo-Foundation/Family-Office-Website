<script setup lang="ts">
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { stewardshipStandard } from '@/data/stewardshipStandard'
import { stewardshipPrinciple } from '@/data/approvedContent'
</script>

<template>
  <section
    class="section-padding-compact bg-parchment"
    aria-labelledby="stewardship-approach-heading"
  >
    <div class="container-wide">
      <div
        class="accent-panel reveal-hidden flex flex-col items-start justify-between gap-8 rounded-sm p-6 md:flex-row md:items-center md:p-10"
      >
        <div class="max-w-2xl">
          <p class="section-label">Our Stewardship Approach</p>
          <h2 id="stewardship-approach-heading" class="heading-section mt-4 text-charcoal">
            {{ stewardshipStandard.name }}
          </h2>
          <p class="mt-4 text-sm leading-relaxed text-slate-light md:text-base">
            {{ stewardshipPrinciple }} — six experience principles govern every decision, from
            investment policy to succession and philanthropy.
          </p>
        </div>
        <div class="flex shrink-0 flex-wrap gap-3">
          <ButtonLink to="/investment-philosophy" variant="primary">
            Investment Philosophy
          </ButtonLink>
          <ButtonLink to="/family-office" variant="outline">
            The Standard
          </ButtonLink>
        </div>
      </div>
    </div>
  </section>
</template>
