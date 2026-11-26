<script setup lang="ts">
defineProps<{ by?: string; dark?: boolean }>()
</script>

<template>
  <div class="slidev-layout quote-layout" :class="{ 'is-dark': dark }">
    <div class="quote-inner">
      <PullQuote :by="by">
        <slot />
      </PullQuote>
    </div>
  </div>
</template>

<style>
.slidev-layout.quote-layout .quote-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 800px;
}
</style>
