<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { philanthropyAreas } from '@/data/content'
import { site } from '@/config/site'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="foundation-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="foundation-heading"
        label="Philanthropy"
        title="Foundation & Impact"
        description="Strategic giving through the Ola Olabinjo Foundation, creating lasting community impact."
        align="center"
      />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="area in philanthropyAreas"
          :key="area.title"
          class="accent-panel-forest reveal-hidden rounded-sm p-6"
        >
          <h3 class="heading-subsection text-charcoal">{{ area.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-light">{{ area.description }}</p>
        </article>
      </div>

      <div class="reveal-hidden mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <ButtonLink to="/philanthropy" variant="outline">Our Philanthropy</ButtonLink>
        <ButtonLink :to="site.foundationUrl" variant="primary" external>
          Ola Olabinjo Foundation
        </ButtonLink>
      </div>
    </div>
  </section>
</template>
