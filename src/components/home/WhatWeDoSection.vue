<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PillarCard from '@/components/ui/PillarCard.vue'
import { whatWeDo } from '@/data/content'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="what-we-do-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="what-we-do-heading"
        label="Capabilities"
        title="What the Family Office Does"
        description="Structured oversight across wealth, governance, assets, legacy, and philanthropy."
      />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <PillarCard
          v-for="(item, index) in whatWeDo"
          :key="item.title"
          :title="item.title"
          :description="item.description"
          :index="index"
          class="reveal-hidden"
        />
      </div>
    </div>
  </section>
</template>
