<script setup lang="ts">
/** Institutional mandate map — geographic nodes and sector orientation */
defineProps<{
  dark?: boolean
}>()

const regions = [
  { id: 'ng', label: 'Nigeria', x: 48, y: 58, primary: true },
  { id: 'ssa', label: 'Sub-Saharan Africa', x: 52, y: 72, primary: false },
  { id: 'uk', label: 'UK & International', x: 44, y: 28, primary: false },
]

const sectors = [
  'Energy',
  'Infrastructure',
  'Financial Services',
  'Real Estate',
  'Technology',
  'Enterprise',
]
</script>

<template>
  <figure
    class="reveal-hidden overflow-hidden rounded-sm border"
    :class="dark ? 'border-border-dark bg-navy/50' : 'border-border bg-ivory/90'"
    aria-labelledby="mandate-map-title"
  >
    <figcaption id="mandate-map-title" class="sr-only">
      Geographic mandate map showing Nigeria as primary jurisdiction, Sub-Saharan Africa regional
      scope, and United Kingdom international presence, with sector focus across energy,
      infrastructure, financial services, real estate, technology, and diversified enterprise.
    </figcaption>

    <div class="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
      <div class="relative p-6 md:p-8">
        <p
          class="text-xs font-semibold uppercase tracking-[0.15em]"
          :class="dark ? 'text-gold-light/80' : 'text-gold-muted'"
        >
          Geographic Mandate
        </p>
        <svg
          viewBox="0 0 100 100"
          class="mt-4 w-full max-w-md"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" :stop-color="dark ? '#2d4a3e' : '#ebe7df'" stop-opacity="0.9" />
              <stop offset="100%" stop-color="transparent" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#mapGlow)" opacity="0.35" />
          <!-- stylised Africa / Atlantic outline -->
          <path
            d="M35 18 L55 15 L68 28 L72 45 L65 68 L52 82 L38 78 L28 58 L30 35 Z"
            fill="none"
            :stroke="dark ? '#B8A06A' : '#9a8860'"
            stroke-width="0.6"
            opacity="0.45"
          />
          <line
            x1="20"
            y1="25"
            x2="35"
            y2="22"
            :stroke="dark ? '#d4c4a0' : '#b8a06a'"
            stroke-width="0.4"
            stroke-dasharray="2 1.5"
            opacity="0.6"
          />
          <text x="12" y="24" :fill="dark ? '#F7F5F0' : '#4a5068'" font-size="3.2" font-family="sans-serif">
            UK
          </text>
          <g v-for="region in regions" :key="region.id">
            <circle
              :cx="region.x"
              :cy="region.y"
              :r="region.primary ? 3.2 : 2.2"
              :fill="region.primary ? (dark ? '#B8A06A' : '#2d4a3e') : 'transparent'"
              :stroke="dark ? '#B8A06A' : '#9a8860'"
              stroke-width="0.7"
            />
            <text
              :x="region.x + (region.id === 'uk' ? 4 : 4)"
              :y="region.y + 1"
              :fill="dark ? '#F7F5F0' : '#1a1a1f'"
              font-size="3"
              font-family="sans-serif"
            >
              {{ region.label.split(' ')[0] }}
            </text>
          </g>
        </svg>
        <ul class="mt-4 space-y-2 text-xs leading-relaxed" :class="dark ? 'text-ivory/65' : 'text-stone'">
          <li><strong class="font-medium" :class="dark ? 'text-ivory' : 'text-charcoal'">Nigeria</strong> — primary jurisdiction</li>
          <li><strong class="font-medium" :class="dark ? 'text-ivory' : 'text-charcoal'">Sub-Saharan Africa</strong> — regional mandate</li>
          <li><strong class="font-medium" :class="dark ? 'text-ivory' : 'text-charcoal'">UK & International</strong> — cross-border diversification</li>
        </ul>
      </div>

      <div
        class="border-t p-6 md:p-8 lg:border-t-0 lg:border-l"
        :class="dark ? 'border-border-dark' : 'border-border'"
      >
        <p
          class="text-xs font-semibold uppercase tracking-[0.15em]"
          :class="dark ? 'text-gold-light/80' : 'text-gold-muted'"
        >
          Sector Orientation
        </p>
        <div class="relative mx-auto mt-6 aspect-square max-w-[220px]">
          <svg viewBox="0 0 100 100" class="h-full w-full" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              :stroke="dark ? '#B8A06A' : '#b8a06a'"
              stroke-width="0.5"
              opacity="0.35"
            />
            <circle
              cx="50"
              cy="50"
              r="24"
              fill="none"
              :stroke="dark ? '#B8A06A' : '#2d4a3e'"
              stroke-width="0.4"
              opacity="0.25"
            />
            <circle cx="50" cy="50" r="4" :fill="dark ? '#B8A06A' : '#2d4a3e'" opacity="0.85" />
            <text
              x="50"
              y="52"
              text-anchor="middle"
              :fill="dark ? '#0F1419' : '#f7f5f0'"
              font-size="3"
              font-weight="600"
              font-family="sans-serif"
            >
              IPS
            </text>
          </svg>
          <span
            v-for="(sector, index) in sectors"
            :key="sector"
            class="absolute text-[0.625rem] font-semibold uppercase tracking-wider"
            :class="dark ? 'text-ivory/75' : 'text-slate-light'"
            :style="{
              left: `${50 + 46 * Math.cos((index / sectors.length) * 2 * Math.PI - Math.PI / 2)}%`,
              top: `${50 + 46 * Math.sin((index / sectors.length) * 2 * Math.PI - Math.PI / 2)}%`,
              transform: 'translate(-50%, -50%)',
            }"
          >
            {{ sector }}
          </span>
        </div>
        <p class="mt-6 text-xs leading-relaxed" :class="dark ? 'text-ivory/55' : 'text-stone'">
          Sector labels reflect strategic orientation under the Investment Policy Statement — not
          public portfolio allocation.
        </p>
      </div>
    </div>
  </figure>
</template>
