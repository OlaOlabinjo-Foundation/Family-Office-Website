<script setup lang="ts">
import { ref } from 'vue'
import HeroSection from '@/components/home/HeroSection.vue'
import HomeEditorialBand from '@/components/home/HomeEditorialBand.vue'
import LegacyStatement from '@/components/home/LegacyStatement.vue'
import HomePillarsGateway from '@/components/home/HomePillarsGateway.vue'
import StewardshipApproachSection from '@/components/home/StewardshipApproachSection.vue'
import WhatWeDoSection from '@/components/home/WhatWeDoSection.vue'
import GovernanceSection from '@/components/home/GovernanceSection.vue'
import InvestmentFocusSection from '@/components/investment/InvestmentFocusSection.vue'
import FoundationSection from '@/components/home/FoundationSection.vue'
import ChairmanMessageSection from '@/components/home/ChairmanMessageSection.vue'
import ResourcesPreviewSection from '@/components/home/ResourcesPreviewSection.vue'
import ContactSection from '@/components/home/ContactSection.vue'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <HeroSection />
    <HomeEditorialBand />
    <LegacyStatement />
    <HomePillarsGateway />
    <StewardshipApproachSection />
    <WhatWeDoSection />
    <GovernanceSection class="home-section-compact" />
    <InvestmentFocusSection compact />
    <FoundationSection />
    <ChairmanMessageSection />
    <ResourcesPreviewSection />
    <ContactSection />
  </div>
</template>

<style scoped>
:deep(.home-section-compact.section-padding) {
  padding-top: 3.5rem;
  padding-bottom: 3.5rem;
}

@media (min-width: 768px) {
  :deep(.home-section-compact.section-padding) {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
}
</style>
