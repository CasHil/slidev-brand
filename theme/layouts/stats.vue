<script setup lang="ts">
defineProps<{ dark?: boolean; pageNumber?: boolean }>()
</script>

<template>
  <div class="slidev-layout stats" :class="{ 'is-dark': dark }">
    <slot />
    <PageNumber v-if="pageNumber" />
  </div>
</template>

<style>
.slidev-layout.stats > h1 {
  margin-bottom: 44px;
}
/* Only for a comparison of two numbers (before and after). One number needs no wrapper. */
.slidev-layout.stats .stats-row {
  display: flex;
  align-items: flex-start;
  gap: 72px;
}
</style>
