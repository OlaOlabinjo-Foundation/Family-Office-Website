<script setup lang="ts">
defineProps<{
  label: string
  title: string
  description?: string
  dark?: boolean
  align?: 'left' | 'center'
  /** Sets id on the h2 — pair with aria-labelledby on the parent section */
  headingId?: string
}>()
</script>

<template>
  <div
    class="mb-12 md:mb-16"
    :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'"
  >
    <p
      class="section-label reveal-hidden"
      :class="dark ? 'text-gold-light/80' : ''"
    >
      {{ label }}
    </p>
    <div
      class="gold-line reveal-hidden mt-4"
      :class="align === 'center' ? 'mx-auto' : ''"
    />
    <h2
      :id="headingId"
      class="heading-section reveal-hidden mt-6"
      :class="dark ? 'text-ivory' : 'text-charcoal'"
    >
      {{ title }}
    </h2>
    <p
      v-if="description"
      class="body-large reveal-hidden mt-5"
      :class="dark ? 'text-ivory/80' : ''"
    >
      {{ description }}
    </p>
  </div>
</template>
