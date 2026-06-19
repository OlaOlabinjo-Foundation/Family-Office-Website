<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import ContactSection from '@/components/home/ContactSection.vue'
import { pageHeroes } from '@/data/pageHeroes'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes.contact!" />
    <ContactSection />
  </div>
</template>
