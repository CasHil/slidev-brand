<script setup lang="ts">
defineProps<{ image: string; dark?: boolean; pageNumber?: boolean }>()
</script>

<template>
  <div class="slidev-layout image-split image-right" :class="{ 'is-dark': dark }">
    <div class="image-split-text">
      <slot />
    </div>
    <LeafImage :src="image" class="image-split-img" />
    <PageNumber v-if="pageNumber" />
  </div>
</template>
