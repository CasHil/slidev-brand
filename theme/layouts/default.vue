<script setup lang="ts">
defineProps<{ dark?: boolean; pageNumber?: boolean }>()
</script>

<template>
  <div class="slidev-layout default" :class="{ 'is-dark': dark }">
    <slot />
    <PageNumber v-if="pageNumber" />
  </div>
</template>

<style>
.slidev-layout.default > h1 {
  margin-bottom: 30px;
}
</style>
