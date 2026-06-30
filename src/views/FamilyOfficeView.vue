<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PillarCard from '@/components/ui/PillarCard.vue'
import FramedImage from '@/components/ui/FramedImage.vue'
import TimelineSection from '@/components/history/TimelineSection.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { familyOfficeContent, chairmanMessage, brand } from '@/data/content'
import { foundingHistory, familyMotto } from '@/data/approvedContent'
import {
  operatingModelServices,
  institutionalPrinciples,
  strategicObjectives,
} from '@/data/familyOfficeInstitution'
import { pageHeroes } from '@/data/pageHeroes'
import { assets, imageAlt } from '@/config/assets'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes['family-office']!" />

    <section id="mission-vision-values" class="section-padding scroll-mt-28 bg-ivory">
      <div class="container-wide">
        <SectionHeading
          label="Institutional Mandate"
          title="Mission, Vision & Principles"
          description="The foundation upon which the Ola Olabinjo Family Office is built."
        />

        <div class="grid gap-5 lg:grid-cols-3">
          <PillarCard
            v-for="item in familyOfficeContent.items"
            :key="item.title"
            :id="item.id"
            :title="item.title"
            :description="item.description"
            class="reveal-hidden"
          />
        </div>
      </div>
    </section>

    <section id="operating-model" class="section-padding scroll-mt-28 bg-parchment">
      <div class="container-wide">
        <SectionHeading
          label="Institution"
          title="Operating Model Overview"
          description="Core service domains through which the Family Office delivers governance, stewardship, and operational support."
        />

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="service in operatingModelServices"
            :key="service"
            class="reveal-hidden accent-panel rounded-sm p-6"
          >
            <h3 class="heading-subsection text-charcoal">{{ service }}</h3>
          </article>
        </div>
      </div>
    </section>

    <section id="principles-detail" class="section-padding scroll-mt-28 bg-ivory">
      <div class="container-wide">
        <SectionHeading
          heading-id="principles-heading"
          label="Standards"
          title="Institutional Principles"
          description="The values that guide decision-making, service delivery, and engagement across the Family Office."
        />

        <ul
          id="principles"
          class="reveal-hidden grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          aria-labelledby="principles-heading"
        >
          <li
            v-for="principle in institutionalPrinciples"
            :key="principle"
            class="board-card rounded-sm px-5 py-4 text-sm font-medium text-charcoal"
          >
            {{ principle }}
          </li>
        </ul>
      </div>
    </section>

    <section id="strategic-objectives" class="section-padding scroll-mt-28 bg-parchment">
      <div class="container-wide">
        <SectionHeading
          label="Direction"
          title="Strategic Objectives"
          description="Long-term aims that align wealth stewardship, governance, family unity, and philanthropic impact."
        />

        <ul class="reveal-hidden grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li
            v-for="objective in strategicObjectives"
            :key="objective"
            class="board-card rounded-sm px-5 py-4"
          >
            <p class="text-sm font-medium text-charcoal">{{ objective }}</p>
          </li>
        </ul>

        <p class="reveal-hidden mt-10 text-center font-serif text-lg italic text-charcoal">
          {{ familyMotto }}
        </p>
      </div>
    </section>

    <section
      class="relative overflow-hidden section-padding"
      aria-labelledby="our-origins-heading"
    >
      <div
        class="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        :style="{ backgroundImage: `url(${assets.chairmanCreamSitting})` }"
        role="img"
        :aria-label="imageAlt.chairmanCreamSitting"
      />
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/82 to-ink/55"
        aria-hidden="true"
      />

      <div class="container-fo relative z-10 max-w-3xl">
        <SectionHeading
          heading-id="our-origins-heading"
          label="Founding History"
          title="Our Origins"
          dark
        />
        <div class="reveal-hidden space-y-5">
          <p
            v-for="(para, i) in foundingHistory.intro.split('\n\n')"
            :key="`intro-${i}`"
            class="text-base leading-relaxed text-ivory/80"
          >
            {{ para }}
          </p>
          <p
            v-for="(para, i) in foundingHistory.purpose.split('\n\n')"
            :key="`purpose-${i}`"
            class="text-base leading-relaxed text-ivory/80"
          >
            {{ para }}
          </p>
          <p class="text-base leading-relaxed text-ivory/80">{{ foundingHistory.closing }}</p>
          <p class="font-serif text-lg italic text-gold-light">{{ brand.motto }}</p>
        </div>
      </div>
    </section>

    <TimelineSection />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div class="reveal-hidden order-2 lg:order-1">
            <SectionHeading
              label="Leadership"
              title="Chairman's Vision"
              description="To create a family office that combines African heritage with world-class governance."
            />
            <blockquote class="mt-6 border-l-2 border-gold/40 pl-6">
              <p class="font-serif text-lg italic leading-relaxed text-charcoal">
                "{{ chairmanMessage.quote }}"
              </p>
              <footer class="mt-4 text-sm text-stone">
                — {{ chairmanMessage.attribution }}, {{ chairmanMessage.title }}
              </footer>
            </blockquote>
            <ButtonLink to="/leadership" variant="outline" class="mt-6">
              Full Biography
            </ButtonLink>
          </div>

          <div class="reveal-hidden order-1 grid gap-5 sm:grid-cols-2 lg:order-2 lg:grid-cols-1 xl:grid-cols-2">
            <FramedImage
              :src="assets.chairmanPortrait"
              :alt="imageAlt.chairmanPortrait"
              caption="Chairman"
              priority
            />
            <FramedImage
              :src="assets.chairmanPortraitAlt"
              :alt="imageAlt.chairmanPortraitAlt"
              caption="Leadership"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
