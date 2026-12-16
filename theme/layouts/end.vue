<script setup lang="ts">
defineProps<{ name?: string }>()
</script>

<template>
  <div class="slidev-layout end is-dark display-h1">
    <div class="end-inner">
      <slot />
    </div>
    <div v-if="name" class="signature">
      <span>{{ name }}</span>
    </div>
  </div>
</template>

<style>
.slidev-layout.end.is-dark {
  padding-left: 66px;
  padding-right: 66px;
}
.slidev-layout.end .signature {
  left: 66px;
  right: 66px;
}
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
  color: var(--c-haze);
}
</style>
