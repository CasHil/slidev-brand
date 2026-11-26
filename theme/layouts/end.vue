<script setup lang="ts">
defineProps<{ name?: string }>()
</script>

<template>
  <div class="slidev-layout end is-dark display-h1">
    <div class="end-inner">
      <slot />
    </div>
    <div v-if="name" class="signature">
      <Sprout />
      <span>{{ name }}</span>
    </div>
  </div>
</template>

<style>
.slidev-layout.end .end-inner {
  height: calc(100% - 40px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 820px;
}
.slidev-layout.end p {
  margin-top: 22px;
  font-size: var(--t-body-lg);
  line-height: 1.3;
  color: var(--c-sage);
}
</style>
