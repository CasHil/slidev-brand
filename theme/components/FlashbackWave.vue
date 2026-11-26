<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const props = withDefaults(defineProps<{
  /** Seconds for the whole flashback: distort, ripple open, settle grayscale. */
  duration?: number
  /** Peak displacement in px at the handover point. */
  strength?: number
  /** Displacement map: an irregular radial ripple, in the deck's public folder. */
  map?: string
  name?: string
  date?: string
}>(), { duration: 5, strength: 450, map: '/flashback-ripple.png' })

const svg = ref<SVGSVGElement | null>(null)
const overlay = ref<HTMLElement | null>(null)
let tween: gsap.core.Tween | null = null

onMounted(() => {
  const el = svg.value?.closest('.slidev-layout') as HTMLElement | null
  const disp = svg.value?.querySelector('feDisplacementMap')
  const cover = overlay.value
  if (!el || !disp || !cover) return

  el.style.transform = 'scale(1.04)'
  const inOut = gsap.parseEase('power2.inOut')
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
  const apply = (scale: number, gray: number, hole: number) => {
    disp.setAttribute('scale', String(scale))
    el.style.filter = `grayscale(${gray}) url(#flashback-wave)`
    if (hole >= 1.3) {
      cover.style.display = 'none'
    }
    else {
      const r = hole * 100
      const mask = `radial-gradient(circle at 50% 50%, transparent ${r}%, black ${r + 2}%)`
      cover.style.maskImage = mask
      cover.style.webkitMaskImage = mask
    }
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply(0, 1, 1.3)
    return
  }

  const state = { t: 0 }
  apply(0, 0, 0)
  tween = gsap.to(state, {
    t: 1,
    duration: props.duration,
    ease: 'none',
    onUpdate: () => {
      const e = inOut(state.t)
      // A bell around the handover: slow in, wildest in the middle, slow out.
      const bell = Math.sin(Math.PI * e)
      const wobble = 1 + 0.18 * Math.sin(state.t * Math.PI * 7)
      // The old slide ripples open from the centre while the wave peaks.
      const hole = 1.3 * inOut(clamp01((e - 0.42) / 0.36))
      const gray = inOut(clamp01((e - 0.45) / 0.5))
      apply(props.strength * bell * wobble, gray, hole)
    },
    onComplete: () => apply(0, 1, 1.3),
  })
})

onBeforeUnmount(() => {
  tween?.kill()
})
</script>

<template>
  <svg ref="svg" width="0" height="0" aria-hidden="true">
    <filter id="flashback-wave" x="-15%" y="-15%" width="130%" height="130%">
      <feImage :href="map" x="-15%" y="-15%" width="130%" height="130%" preserveAspectRatio="none" result="ripple" />
      <feDisplacementMap in="SourceGraphic" in2="ripple" xChannelSelector="R" yChannelSelector="G" scale="0" />
    </filter>
  </svg>
  <!-- A copy of the cover sits on top, so the flashback visibly starts on "slide 1"
       and ripples open to reveal this slide. -->
  <div ref="overlay" class="flashback-cover slidev-layout cover is-dark display-h1">
    <div class="cover-grid">
      <div class="cover-text">
        <slot />
      </div>
    </div>
    <div v-if="name || date" class="signature">
      <Sprout />
      <span v-if="name">{{ name }}</span>
      <span v-if="date" class="muted">{{ date }}</span>
    </div>
  </div>
</template>

<style>
.flashback-cover {
  position: absolute;
  inset: 0;
  z-index: 5;
}
</style>
