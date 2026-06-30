<script setup lang="ts">
import { familyMotto } from '@/data/approvedContent'
</script>

<template>
  <section
    class="relative overflow-hidden border-y border-border bg-parchment py-14 md:py-20"
    aria-labelledby="editorial-band-heading"
  >
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.35]"
      aria-hidden="true"
      style="
        background-image: radial-gradient(circle at 50% 0%, rgba(196, 165, 116, 0.12), transparent 55%);
      "
    />

    <div class="container-fo relative text-center">
      <p class="section-label reveal-hidden">Institutional Stewardship</p>
      <div class="gold-line reveal-hidden mx-auto mt-4" />
      <h2
        id="editorial-band-heading"
        class="heading-display reveal-hidden mt-8 text-[clamp(2.25rem,5vw,3.75rem)] text-charcoal"
      >
        An institution built for generations.
      </h2>
      <p class="body-large reveal-hidden mx-auto mt-6 max-w-2xl">
        Board-governed stewardship rooted in African heritage and global institutional standards —
        where people, purpose, and legacy come before display.
      </p>
      <p class="reveal-hidden mx-auto mt-8 max-w-xl font-serif text-lg italic text-charcoal/85 md:text-xl">
        "{{ familyMotto }}"
      </p>
    </div>
  </section>
</template>
