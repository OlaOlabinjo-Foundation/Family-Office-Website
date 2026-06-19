<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { wealthStewardshipModel } from '@/data/content'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="wealth-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="wealth-heading"
        label="Stewardship"
        title="Wealth Stewardship Model"
        description="Disciplined oversight of investments, assets, treasury, and risk aligned to long-term preservation."
      />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(item, index) in wealthStewardshipModel"
          :key="item.title"
          class="reveal-hidden board-card rounded-sm p-6 md:p-8"
        >
          <span class="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold-muted">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <h3 class="heading-subsection mt-3 text-charcoal">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-light">{{ item.description }}</p>
        </article>
      </div>

      <div class="reveal-hidden mt-12 text-center">
        <ButtonLink to="/wealth-stewardship" variant="outline">View Wealth Stewardship</ButtonLink>
      </div>
    </div>
  </section>
</template>
