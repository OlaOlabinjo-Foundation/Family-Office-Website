import { onMounted, onUnmounted, type Ref } from 'vue'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenis() {
  let lenis: Lenis | null = null

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)
  })

  onUnmounted(() => {
    lenis?.destroy()
    lenis = null
  })
}

export function useScrollReveal(containerRef: Ref<HTMLElement | null>) {
  onMounted(() => {
    if (!containerRef.value) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      containerRef.value.querySelectorAll('.reveal-hidden').forEach((el) => {
        el.classList.remove('reveal-hidden')
      })
      return
    }

    const elements = containerRef.value.querySelectorAll('.reveal-hidden')
    elements.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      })
    })
  })
}

export function useParallax(elementRef: Ref<HTMLElement | null>, speed = 0.15) {
  onMounted(() => {
    if (!elementRef.value) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.to(elementRef.value, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: elementRef.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  })
}

export function useHeroAnimation(heroRef: Ref<HTMLElement | null>) {
  onMounted(() => {
    if (!heroRef.value) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return

    const watermark = heroRef.value.querySelector('[data-hero="watermark"]')
    if (watermark) {
      gsap.to(watermark, {
        y: 48,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.value,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from(watermark, {
      opacity: 0,
      scale: 0.92,
      duration: 1.6,
      delay: 0.15,
    })
      .from(heroRef.value.querySelector('[data-hero="label"]'), {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.2,
      })
      .from(
        heroRef.value.querySelector('[data-hero="title"]'),
        { opacity: 0, y: 40, duration: 1.4 },
        '-=0.6',
      )
      .from(
        heroRef.value.querySelector('[data-hero="subtitle"]'),
        { opacity: 0, y: 30, duration: 1.2 },
        '-=0.8',
      )
      .from(
        heroRef.value.querySelector('[data-hero="differentiation"]'),
        { opacity: 0, y: 24, duration: 1 },
        '-=0.7',
      )
      .from(
        heroRef.value.querySelector('[data-hero="line"]'),
        { scaleX: 0, duration: 1, transformOrigin: 'center' },
        '-=0.6',
      )
      .from(
        heroRef.value.querySelector('[data-hero="motto"]'),
        { opacity: 0, y: 20, duration: 0.8 },
        '-=0.5',
      )
      .from(
        heroRef.value.querySelector('[data-hero="motto-yoruba"]') ?? [],
        { opacity: 0, y: 16, duration: 0.8 },
        '-=0.45',
      )
      .from(
        heroRef.value.querySelector('[data-hero="actions"]'),
        { opacity: 0, y: 20, duration: 0.8 },
        '-=0.4',
      )
      .from(
        heroRef.value.querySelector('[data-hero="scroll"]'),
        { opacity: 0, duration: 0.8 },
        '-=0.35',
      )
  })
}

/** Smooth scroll to in-page anchor targets (accounts for fixed header). */
export function useHashScroll() {
  onMounted(() => {
    const headerOffset = 96

    function scrollToHash(hash: string) {
      const el = document.querySelector(hash)
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top, behavior: 'smooth' })
    }

    document.addEventListener('click', (event) => {
      const link = (event.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!(link instanceof HTMLAnchorElement)) return

      const hash = link.getAttribute('href')
      if (!hash || hash === '#') return

      if (!document.querySelector(hash)) return

      event.preventDefault()
      scrollToHash(hash)
      history.replaceState(null, '', hash)
    })

    if (window.location.hash) {
      requestAnimationFrame(() => scrollToHash(window.location.hash))
    }
  })
}

/** Animate institutional proof stats when they enter view */
export function useStatReveal(containerRef: Ref<HTMLElement | null>) {
  onMounted(() => {
    if (!containerRef.value) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stats = containerRef.value.querySelectorAll<HTMLElement>('[data-stat-value]')

    stats.forEach((el) => {
      const raw = el.dataset.statValue ?? el.textContent ?? ''
      const match = raw.match(/^(\d+)(.*)$/)
      if (!match || prefersReducedMotion) return

      const target = Number(match[1])
      const suffix = match[2]
      const counter = { value: 0 }

      gsap.to(counter, {
        value: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.value)}${suffix}`
        },
      })
    })
  })
}
