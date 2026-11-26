<script setup lang="ts">
import { ref } from 'vue'
import { enter, pop, useClickTimeline } from '../composables/motion'

/**
 * Reveals each direct child one per click, starting at click `at`.
 * With `at: 0` the first child plays on arrival. Add the number of clicks to the slide's `clicks:`.
 */
const props = withDefaults(defineProps<{
  at?: number
  effect?: 'up' | 'left' | 'pop' | 'fade'
}>(), { at: 1, effect: 'up' })

const root = ref<HTMLElement | null>(null)

useClickTimeline(root, ({ tl, step }) => {
  let items = [...root.value!.children] as HTMLElement[]
  // A single list or grid wrapper: stagger its items instead.
  if (items.length === 1 && ['UL', 'OL', 'DIV'].includes(items[0].tagName))
    items = [...items[0].children] as HTMLElement[]
  for (const child of items) {
    step((t) => {
      if (props.effect === 'pop') pop(tl, child, t)
      else if (props.effect === 'left') enter(tl, child, t, { x: -24, y: 0 })
      else if (props.effect === 'fade') enter(tl, child, t, { y: 0 })
      else enter(tl, child, t)
    })
  }
}, { from: props.at })
</script>

<template>
  <div ref="root" class="stagger">
    <slot />
  </div>
</template>
