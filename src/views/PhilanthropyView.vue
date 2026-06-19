<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import ImpactHighlightsSection from '@/components/philanthropy/ImpactHighlightsSection.vue'
import { philanthropyAreas } from '@/data/content'
import {
  foundationRelationship,
  foundationContact,
  foundationMotto,
  familyMotto,
} from '@/data/approvedContent'
import { pageHeroes } from '@/data/pageHeroes'
import { site } from '@/config/site'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes.philanthropy!" />

    <section class="section-padding bg-ivory">
      <div class="container-fo max-w-3xl">
        <SectionHeading
          label="Foundation Relationship"
          title="Family Office & Foundation"
        />
        <div class="reveal-hidden space-y-5">
          <p
            v-for="(para, i) in foundationRelationship.intro.split('\n\n')"
            :key="`intro-${i}`"
            class="body-text"
          >
            {{ para }}
          </p>
          <p class="body-text">{{ foundationRelationship.roles }}</p>
          <blockquote class="border-l-2 border-gold/40 pl-6">
            <p class="font-serif text-xl italic text-charcoal">"{{ foundationMotto }}"</p>
          </blockquote>
          <p class="body-text">{{ foundationRelationship.allocation }}</p>
          <p class="body-text">{{ foundationRelationship.independence }}</p>
          <p class="body-text">{{ foundationRelationship.closing }}</p>
          <ul class="space-y-2">
            <li
              v-for="point in foundationRelationship.stewardshipPoints"
              :key="point"
              class="flex gap-2 body-text"
            >
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {{ point }}
            </li>
          </ul>
          <p class="font-serif text-lg italic text-charcoal">{{ familyMotto }}</p>
        </div>
      </div>
    </section>

    <section class="section-padding bg-parchment">
      <div class="container-wide">
        <SectionHeading
          label="Impact Areas"
          title="Strategic Giving"
          description="Focused philanthropy creating measurable, lasting community impact."
          align="center"
        />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="area in philanthropyAreas"
            :key="area.title"
            class="accent-panel-forest reveal-hidden rounded-sm p-6"
          >
            <h3 class="heading-subsection text-charcoal">{{ area.title }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-light">{{ area.description }}</p>
          </article>
        </div>

        <div class="reveal-hidden mt-12 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/resources/foundation-impact-summary" variant="primary">
            Impact Summary
          </ButtonLink>
          <ButtonLink :to="site.foundationUrl" variant="outline" external>
            Visit Foundation →
          </ButtonLink>
        </div>
      </div>
    </section>

    <ImpactHighlightsSection />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading label="Foundation Contact" title="Contact the Foundation" />

        <div class="reveal-hidden grid gap-8 lg:grid-cols-2">
          <div class="board-card rounded-sm p-6 md:p-8">
            <h3 class="heading-subsection text-charcoal">{{ foundationContact.nigeriaOffice.label }}</h3>
            <address class="mt-4 not-italic text-sm leading-relaxed text-slate-light">
              <span v-for="line in foundationContact.nigeriaOffice.lines" :key="line" class="block">
                {{ line }}
              </span>
            </address>
          </div>
          <div class="board-card rounded-sm p-6 md:p-8">
            <h3 class="heading-subsection text-charcoal">{{ foundationContact.ukOffice.label }}</h3>
            <address class="mt-4 not-italic text-sm leading-relaxed text-slate-light">
              <span v-for="line in foundationContact.ukOffice.lines" :key="line" class="block">
                {{ line }}
              </span>
            </address>
          </div>
        </div>

        <div class="reveal-hidden mt-8 board-card rounded-sm p-6 md:p-8">
          <p class="body-text">{{ foundationContact.jurisdiction }}</p>
          <p class="body-text mt-4">{{ foundationContact.enquiries }}</p>
          <dl class="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            <div>
              <dt class="font-semibold uppercase tracking-wider text-charcoal">Telephone</dt>
              <dd class="mt-1 text-slate-light">
                <a :href="`tel:${foundationContact.phone.replace(/\s/g, '')}`" class="hover:text-charcoal">
                  {{ foundationContact.phone }}
                </a>
              </dd>
            </div>
            <div>
              <dt class="font-semibold uppercase tracking-wider text-charcoal">Email</dt>
              <dd class="mt-1 text-slate-light">
                <a :href="`mailto:${foundationContact.email}`" class="hover:text-charcoal">
                  {{ foundationContact.email }}
                </a>
              </dd>
            </div>
            <div>
              <dt class="font-semibold uppercase tracking-wider text-charcoal">Website</dt>
              <dd class="mt-1 text-slate-light">
                <a :href="foundationContact.website" target="_blank" rel="noopener noreferrer" class="hover:text-charcoal">
                  theolaolabinjofoundation.org
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  </div>
</template>
