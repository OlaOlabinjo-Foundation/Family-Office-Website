<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PillarCard from '@/components/ui/PillarCard.vue'
import FramedImage from '@/components/ui/FramedImage.vue'
import TimelineSection from '@/components/history/TimelineSection.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { familyOfficeContent, principles, chairmanMessage, brand } from '@/data/content'
import { foundingHistory, familyMotto } from '@/data/approvedContent'
import { stewardshipStandard } from '@/data/stewardshipStandard'
import { pageHeroes } from '@/data/pageHeroes'
import { assets, imageAlt } from '@/config/assets'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes['family-office']!" />

    <section class="section-padding bg-ivory">
      <div class="container-fo max-w-3xl">
        <SectionHeading label="Founding History" title="Our Origins" />
        <div class="reveal-hidden space-y-5">
          <p
            v-for="(para, i) in foundingHistory.intro.split('\n\n')"
            :key="`intro-${i}`"
            class="body-text"
          >
            {{ para }}
          </p>
          <p
            v-for="(para, i) in foundingHistory.purpose.split('\n\n')"
            :key="`purpose-${i}`"
            class="body-text"
          >
            {{ para }}
          </p>
          <p class="body-text">{{ foundingHistory.closing }}</p>
          <p class="font-serif text-lg italic text-charcoal">{{ brand.motto }}</p>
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

    <section class="section-padding bg-ivory-dark/30">
      <div class="container-wide">
        <SectionHeading
          heading-id="stewardship-standard-heading"
          :label="stewardshipStandard.name"
          :title="stewardshipStandard.tagline"
          :description="stewardshipStandard.description"
        />

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(principle, index) in principles"
            :key="principle.title"
            class="reveal-hidden board-card rounded-sm p-6"
          >
            <span class="section-label text-stone">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3 class="heading-subsection mt-2 text-charcoal">{{ principle.title }}</h3>
            <p class="body-text mt-2">{{ principle.description }}</p>
          </article>
        </div>

        <p class="reveal-hidden mt-10 text-center font-serif text-lg italic text-charcoal">
          {{ familyMotto }}
        </p>
      </div>
    </section>

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading
          label="Human Driven"
          title="Mission, Vision & Values"
          description="The foundation upon which the Ola Olabinjo Family Office is built."
        />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PillarCard
            v-for="(item, index) in familyOfficeContent.items"
            :key="item.title"
            :title="item.title"
            :description="item.description"
            :index="index"
            class="reveal-hidden"
          />
        </div>
      </div>
    </section>
  </div>
</template>
