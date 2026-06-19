<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import FramedImage from '@/components/ui/FramedImage.vue'
import GovernanceStructure from '@/components/governance/GovernanceStructure.vue'
import ThreeLinesOfDefence from '@/components/governance/ThreeLinesOfDefence.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { assets, imageAlt } from '@/config/assets'
import { useParallax } from '@/composables/useMotion'

const boardroomRef = ref<HTMLElement | null>(null)
useParallax(boardroomRef, 0.08)
</script>

<template>
  <section class="section-padding bg-parchment" aria-labelledby="governance-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="governance-heading"
        label="Institutional Framework"
        title="Governance Architecture"
        description="Board-led oversight with defined structures, committees, and independent assurance."
      />

      <div ref="boardroomRef" class="reveal-hidden mb-16">
        <FramedImage
          :src="assets.boardroomVisual"
          :alt="imageAlt.boardroomVisual"
          aspect="landscape"
          caption="Boardroom governance — fiduciary oversight and strategic direction"
        />
      </div>

      <div class="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 class="heading-subsection reveal-hidden mb-8 text-charcoal">
            Governance Structure
          </h3>
          <GovernanceStructure />
        </div>
        <div>
          <h3 class="heading-subsection reveal-hidden mb-8 text-charcoal">
            Three Lines of Defence
          </h3>
          <ThreeLinesOfDefence />
        </div>
      </div>

      <div class="reveal-hidden mt-12 text-center">
        <ButtonLink to="/governance" variant="outline">Explore Governance</ButtonLink>
      </div>
    </div>
  </section>
</template>
