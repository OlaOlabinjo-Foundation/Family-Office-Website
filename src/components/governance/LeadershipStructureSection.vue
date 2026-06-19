<script setup lang="ts">
import { leadershipStructure } from '@/data/approvedContent'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="leadership-structure-heading">
    <div class="container-wide">
      <div class="reveal-hidden mb-12 max-w-2xl">
        <p class="section-label">Organisation</p>
        <div class="gold-line mt-4" />
        <h2 id="leadership-structure-heading" class="heading-section mt-6 text-charcoal">
          Governance Leadership Structure
        </h2>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <article class="reveal-hidden board-card rounded-sm p-6 md:p-8">
          <p class="section-label text-stone">Family Patriarch and Chairman</p>
          <h3 class="heading-subsection mt-3 text-charcoal">
            {{ leadershipStructure.chairman.name }}
          </h3>
          <p class="mt-1 text-sm text-stone">{{ leadershipStructure.chairman.title }}</p>
        </article>

        <article class="reveal-hidden board-card rounded-sm p-6 md:p-8">
          <p class="section-label text-stone">Board of Trustees</p>
          <ul class="mt-4 space-y-3">
            <li v-for="trustee in leadershipStructure.trustees" :key="trustee.name">
              <p class="font-medium text-charcoal">{{ trustee.name }}</p>
              <p class="text-sm text-stone">{{ trustee.title }}</p>
            </li>
          </ul>
        </article>

        <article class="reveal-hidden board-card rounded-sm p-6 md:p-8 lg:col-span-2">
          <p class="section-label text-stone">Family Office Executive Management</p>
          <h3 class="heading-subsection mt-3 text-charcoal">
            {{ leadershipStructure.executive.name }}
          </h3>
          <p class="mt-1 text-sm text-stone">{{ leadershipStructure.executive.title }}</p>
          <ul class="mt-5 grid gap-2 sm:grid-cols-2">
            <li
              v-for="item in leadershipStructure.executive.responsibilities"
              :key="item"
              class="flex gap-2 text-sm text-slate-light"
            >
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {{ item }}
            </li>
          </ul>
        </article>
      </div>

      <p class="reveal-hidden body-text mt-8 max-w-3xl border-l-2 border-gold/30 pl-6">
        {{ leadershipStructure.chairmanNote }}
      </p>
    </div>
  </section>
</template>
