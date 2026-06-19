<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { brand } from '@/data/content'
import { institutionalProof } from '@/data/culturalIdentity'
import { useStatReveal } from '@/composables/useMotion'

const sectionRef = ref<HTMLElement | null>(null)
useStatReveal(sectionRef)

function statValue(value: string) {
  return /^\d/.test(value) ? value : undefined
}
</script>

<template>
  <section ref="sectionRef" class="section-padding bg-ivory" aria-labelledby="legacy-heading">
    <div class="container-fo">
      <SectionHeading
        heading-id="legacy-heading"
        label="Our Commitment"
        title="Preserving Wealth. Protecting Values. Building Legacy."
        :description="brand.description"
        align="center"
      />

      <blockquote class="reveal-hidden mx-auto mt-12 max-w-3xl text-center">
        <p class="font-serif text-2xl italic leading-relaxed text-charcoal md:text-3xl">
          "This family office exists to preserve wealth, protect values, strengthen governance,
          and build a lasting legacy."
        </p>
      </blockquote>

      <div class="reveal-hidden mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="point in institutionalProof"
          :key="point.label"
          class="proof-stat text-center"
        >
          <p
            class="font-serif text-3xl text-forest md:text-4xl"
            :data-stat-value="statValue(point.value)"
          >
            {{ point.value }}
          </p>
          <p class="mt-2 text-sm font-medium text-charcoal">{{ point.label }}</p>
          <p class="mt-1 text-xs text-stone">{{ point.detail }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.proof-stat {
  position: relative;
  padding-top: 0.5rem;
}

.proof-stat::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 1.5rem;
  height: 1px;
  transform: translateX(-50%);
  background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
}
</style>
