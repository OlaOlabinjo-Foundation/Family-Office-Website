<script setup lang="ts">
import { chairmanMessage } from '@/data/content'
import { assets, imageAlt } from '@/config/assets'
import FramedImage from '@/components/ui/FramedImage.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="chairman-heading">
    <div class="container-wide">
      <div class="grid items-center gap-12 lg:grid-cols-[minmax(280px,360px)_1fr] lg:gap-16">
        <div class="reveal-hidden mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none">
          <FramedImage
            :src="assets.chairmanPortrait"
            :alt="imageAlt.chairmanPortrait"
            :caption="`${chairmanMessage.attribution} — ${chairmanMessage.title}`"
            priority
          />
        </div>

        <div class="reveal-hidden text-center lg:text-left">
          <p class="section-label">Leadership</p>
          <div class="gold-line mt-4 lg:mx-0 mx-auto" />
          <h2 id="chairman-heading" class="heading-section mt-6 text-charcoal">
            Chairman's Message
          </h2>

          <blockquote class="mt-8">
            <p class="font-serif text-xl italic leading-relaxed text-charcoal md:text-2xl">
              "{{ chairmanMessage.quote }}"
            </p>
          </blockquote>

          <div class="mt-8">
            <p class="font-serif text-lg text-charcoal">{{ chairmanMessage.attribution }}</p>
            <p class="mt-1 text-sm uppercase tracking-[0.15em] text-stone">
              {{ chairmanMessage.title }}
            </p>
            <ButtonLink to="/leadership" variant="outline" class="mt-6">
              Full Biography
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
