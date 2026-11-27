<script setup lang="ts">
withDefaults(defineProps<{ src: string; flip?: boolean }>(), { flip: false })
</script>

<template>
  <div class="leaf-video" :class="{ flip }">
    <video :src="src" autoplay loop muted playsinline />
  </div>
</template>

<style scoped>
.leaf-video {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--r-leaf);
  background: var(--c-sage);
}
.leaf-video.flip {
  border-radius: 46% 0 46% 0;
}
.leaf-video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
