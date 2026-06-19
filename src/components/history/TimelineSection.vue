<script setup lang="ts">
import { computed } from 'vue'
import { foundingTimeline } from '@/data/approvedContent'
import { brand } from '@/data/content'

const milestoneTitles = new Set([
  'Establishment of the Family Office',
  'Ola Olabinjo Foundation',
])

const entries = computed(() =>
  foundingTimeline.map((entry, index) => ({
    ...entry,
    index,
    isMilestone: milestoneTitles.has(entry.title),
    isFuture: entry.period.includes('Beyond'),
  })),
)
</script>

<template>
  <section class="section-padding bg-ivory-dark/30" aria-labelledby="timeline-heading">
    <div class="container-wide">
      <div class="reveal-hidden mx-auto mb-16 max-w-2xl text-center lg:mb-20">
        <p class="section-label">Heritage</p>
        <div class="gold-line mx-auto mt-4" />
        <h2 id="timeline-heading" class="heading-section mt-6 text-charcoal">
          A Legacy in Formation
        </h2>
        <p class="body-text mt-4">
          From entrepreneurial foundations to institutional stewardship — the journey that led to
          the establishment of {{ brand.name }} in {{ brand.established }}.
        </p>
      </div>

      <div class="relative mx-auto max-w-4xl">
        <div
          class="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-gold/50 via-gold/25 to-transparent md:left-8"
          aria-hidden="true"
        />

        <ol class="space-y-0">
          <li
            v-for="entry in entries"
            :key="`${entry.period}-${entry.title}`"
            class="reveal-hidden relative pl-14 md:pl-20"
            :class="entry.index < entries.length - 1 ? 'pb-12 md:pb-14' : ''"
          >
            <div
              class="absolute left-2.5 top-1.5 flex h-4 w-4 items-center justify-center md:left-6"
              aria-hidden="true"
            >
              <span
                class="block rounded-full border-2 bg-ivory transition-all"
                :class="
                  entry.isMilestone
                    ? 'h-4 w-4 border-gold bg-gold/20 shadow-[0_0_0_4px_rgba(184,160,106,0.15)]'
                    : entry.isFuture
                      ? 'h-3 w-3 border-gold/40'
                      : 'h-3 w-3 border-gold/60'
                "
              />
            </div>

            <article
              class="board-card rounded-sm p-6 md:p-7"
              :class="entry.isMilestone ? 'border-gold/25 bg-ivory ring-1 ring-gold/10' : ''"
            >
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <time
                  class="text-xs font-semibold uppercase tracking-[0.18em]"
                  :class="entry.isMilestone ? 'text-gold' : 'text-gold-muted'"
                >
                  {{ entry.period }}
                </time>
                <span
                  v-if="entry.isMilestone"
                  class="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-gold-muted"
                >
                  Milestone
                </span>
              </div>
              <h3 class="heading-subsection mt-3 text-charcoal">{{ entry.title }}</h3>
              <p class="body-text mt-3">{{ entry.description }}</p>
            </article>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
