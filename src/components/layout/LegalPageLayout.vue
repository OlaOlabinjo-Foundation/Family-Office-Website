<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'

defineProps<{
  label: string
  title: string
  description?: string
}>()
</script>

<template>
  <article class="section-padding bg-ivory pt-10 lg:pt-12">
    <div class="container-fo max-w-3xl">
      <SectionHeading :label="label" :title="title" :description="description" />
      <div class="prose-legal reveal-hidden space-y-6">
        <slot />
      </div>
    </div>
  </article>
</template>

<style scoped>
.prose-legal :deep(h2) {
  font-family: var(--font-serif);
  font-size: 1.375rem;
  font-weight: 500;
  color: var(--color-charcoal);
  margin-top: 2rem;
}

.prose-legal :deep(p),
.prose-legal :deep(li) {
  font-size: 0.9375rem;
  line-height: 1.75;
  color: var(--color-slate-light);
}

.prose-legal :deep(ul) {
  padding-left: 1.25rem;
  list-style: disc;
}

.prose-legal :deep(li + li) {
  margin-top: 0.5rem;
}
</style>
