<script setup lang="ts">
defineProps<{ image?: string; name?: string; date?: string | number }>()
</script>

<template>
  <div class="slidev-layout cover is-dark display-h1">
    <div class="cover-grid" :class="{ 'has-image': image }">
      <div class="cover-text">
        <slot />
      </div>
      <LeafImage v-if="image" :src="image" class="cover-image" />
    </div>
    <div v-if="name || date" class="signature">
      <span v-if="name">{{ name }}</span>
      <span v-if="date" class="muted">{{ date }}</span>
    </div>
  </div>
</template>

<style>
.slidev-layout.cover {
  padding: 58px 66px 44px;
}
.slidev-layout.cover .signature {
  left: 66px;
  right: 66px;
}
.slidev-layout.cover .cover-grid {
  height: calc(100% - 44px);
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: 40px;
}
.slidev-layout.cover .cover-grid.has-image {
  grid-template-columns: 1.35fr 1fr;
}
.slidev-layout.cover .cover-image {
  height: 300px;
  width: 300px;
  justify-self: end;
}
.slidev-layout.cover p {
  margin-top: 22px;
  font-size: var(--t-body-lg);
  line-height: 1.3;
  color: var(--c-haze);
}
</style>
