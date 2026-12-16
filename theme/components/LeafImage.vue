<script setup lang="ts">
defineProps<{ src: string; alt?: string; flip?: boolean }>()
</script>

<template>
  <div class="leaf-image" :class="{ flip }">
    <img :src="src" :alt="alt ?? ''">
  </div>
</template>

<style scoped>
.leaf-image {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--r-photo);
  border: 5px solid var(--c-sunflower);
  background: var(--c-track);
}
.leaf-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
