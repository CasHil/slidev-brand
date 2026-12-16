<script setup lang="ts">
import { ref } from 'vue'
import { enter, splitWords, useClickTimeline } from '../composables/motion'

/**
 * build: 'lines' reveals each block (heading, paragraph) one per click; set `clicks:` to the count minus one
 *        (the first block is there on arrival).
 * build: 'words' builds the headline word by word on arrival, no clicks needed.
 */
const props = defineProps<{ build?: 'lines' | 'words'; light?: boolean }>()

const content = ref<HTMLElement | null>(null)

if (props.build === 'lines') {
  useClickTimeline(content, ({ tl, step }) => {
    const blocks = [...content.value!.children] as HTMLElement[]
    blocks.slice(1).forEach(b => step(t => enter(tl, b, t, { y: 18 })))
  })
}
else if (props.build === 'words') {
  useClickTimeline(content, ({ tl, step, q }) => {
    const words = q('h1').flatMap(h => splitWords(h))
    step(t => enter(tl, words, t, { y: 22, duration: 0.4, stagger: 0.07 }))
  }, { from: 0, maxTravel: 3 })
}
</script>

<template>
  <div class="slidev-layout statement display-h1" :class="{ 'is-dark': !light }">
    <div class="statement-inner">
      <div ref="content" class="statement-content">
        <slot />
      </div>
    </div>
  </div>
</template>

<style>
.slidev-layout.statement.is-dark {
  padding-left: 66px;
  padding-right: 66px;
}
.slidev-layout.statement .signature {
  left: 66px;
  right: 66px;
}
.slidev-layout.statement .statement-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 820px;
}
.slidev-layout.statement h1 + h1 {
  margin-top: 30px;
}
.slidev-layout.statement p {
  margin-top: 22px;
  font-size: var(--t-body-lg);
  line-height: 1.3;
}
.slidev-layout.statement.is-dark p {
  color: var(--c-haze);
}
</style>
