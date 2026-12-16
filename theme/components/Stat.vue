<script setup lang="ts">
import { ref } from 'vue'
import { countTo, enter, pop, useClickTimeline } from '../composables/motion'

const props = withDefaults(defineProps<{
  value: number
  label: string
  prefix?: string
  suffix?: string
  /** Count up from 0 on click `at`. */
  count?: boolean
  at?: number
}>(), { prefix: '', suffix: '', count: false, at: 1 })

const root = ref<HTMLElement | null>(null)
const num = ref<HTMLElement | null>(null)

if (props.count) {
  useClickTimeline(root, ({ tl, step, q }) => {
    step((t) => {
      pop(tl, q('.stat-number'), t)
      countTo(tl, num.value, props.value, t + 0.1)
      enter(tl, q('.stat-label'), t + 0.25)
    })
  }, { from: props.at })
}
</script>

<template>
  <div ref="root" class="stat">
    <div class="stat-number">{{ prefix }}<span ref="num">{{ value }}</span>{{ suffix }}</div>
    <div class="stat-label">{{ label }}</div>
  </div>
</template>

<style scoped>
/* One number is the evidence for the headline. Left-aligned, like everything else. */
.stat-number {
  font-size: var(--t-data-number);
  font-family: var(--f-display);
  font-weight: 800;
  line-height: 0.86;
  letter-spacing: -0.03em;
  margin-left: -0.04em;
  color: var(--c-indigo);
  font-variant-numeric: tabular-nums;
}
.stat-label {
  margin-top: 4px;
  max-width: 420px;
  font-family: var(--f-display);
  font-size: var(--t-data-label);
  font-weight: 700;
  line-height: 1.2;
}
</style>

<style>
/* Unscoped: the dark variant depends on the layout around the component. */
.slidev-layout.is-dark .stat-number {
  color: var(--c-sunflower);
}
</style>
