<script setup lang="ts">
import { assets, imageAlt } from '@/config/assets'

export type BrandMarkVariant =
  | 'icon'
  | 'horizontal-light'
  | 'horizontal-dark'
  | 'formal-dark'

withDefaults(
  defineProps<{
    variant?: BrandMarkVariant
  }>(),
  { variant: 'horizontal-light' },
)
</script>

<template>
  <!-- Version A: icon only — homepage header on dark hero -->
  <img
    v-if="variant === 'icon'"
    :src="assets.logoIcon"
    :alt="imageAlt.logoIcon"
    class="brand-mark-icon block h-full w-auto"
    decoding="async"
  />

  <!-- Version B (light): horizontal lockup for ivory header -->
  <img
    v-else-if="variant === 'horizontal-light'"
    :src="assets.logoHorizontalLight"
    :alt="imageAlt.logoHorizontal"
    class="brand-mark-horizontal-light block h-10 w-auto sm:h-11 md:h-12"
    decoding="async"
  />

  <!-- Version B (dark): horizontal lockup image for dark surfaces -->
  <img
    v-else-if="variant === 'horizontal-dark'"
    :src="assets.logoHorizontalDark"
    :alt="imageAlt.logoHorizontal"
    class="brand-mark-horizontal-dark block h-full w-auto"
    decoding="async"
  />

  <!-- Formal signature — footer and institutional moments -->
  <img
    v-else-if="variant === 'formal-dark'"
    :src="assets.logoFormalDark"
    :alt="imageAlt.logoFormal"
    class="brand-mark-formal block h-auto w-full max-w-[17rem]"
    decoding="async"
  />
</template>
