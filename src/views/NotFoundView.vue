<script setup lang="ts">
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { brand } from '@/data/content'
</script>

<template>
  <section class="heritage-pattern flex min-h-[70vh] items-center section-padding pt-10 lg:pt-12">
    <div class="container-fo text-center">
      <p class="section-label text-gold-muted">404</p>
      <h1 class="heading-display mt-6 text-charcoal">Page not found</h1>
      <p class="body-text mx-auto mt-6 max-w-md text-stone">
        The page you requested is not available on the {{ brand.shortName }} public website. All
        enquiries remain confidential.
      </p>
      <div class="mt-10 flex flex-wrap justify-center gap-4">
        <ButtonLink to="/" variant="primary">Return home</ButtonLink>
        <ButtonLink to="/contact" variant="outline">Contact</ButtonLink>
      </div>
    </div>
  </section>
</template>
