<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const props = withDefaults(defineProps<{
  /** Seconds from full distortion to a static grayscale frame. */
  duration?: number
  /** Peak displacement in px at the start of the flashback. */
  strength?: number
}>(), { duration: 4, strength: 220 })

const svg = ref<SVGSVGElement | null>(null)
let tween: gsap.core.Tween | null = null

onMounted(() => {
  const el = svg.value?.closest('.slidev-layout') as HTMLElement | null
  const disp = svg.value?.querySelector('feDisplacementMap')
  if (!el || !disp) return

  el.style.transform = 'scale(1.04)'
  const ease = gsap.parseEase('power2.inOut')
  const apply = (scale: number, gray: number) => {
    disp.setAttribute('scale', String(scale))
    el.style.filter = `grayscale(${gray}) url(#flashback-wave)`
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply(0, 1)
    return
  }

  const state = { t: 0 }
  apply(props.strength, 0)
  tween = gsap.to(state, {
    t: 1,
    duration: props.duration,
    ease: 'none',
    onUpdate: () => {
      const eased = ease(state.t)
      const decay = 1 - eased
      // The undulation rides on the decay, so the wave dies out with the distortion.
      const wobble = 1 + 0.25 * Math.sin(state.t * Math.PI * 5)
      apply(props.strength * decay * wobble, eased)
    },
    onComplete: () => apply(0, 1),
  })
})

onBeforeUnmount(() => {
  tween?.kill()
})
</script>

<template>
  <svg ref="svg" width="0" height="0" aria-hidden="true">
    <filter id="flashback-wave" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011 0.019" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" />
    </filter>
  </svg>
</template>
