<script setup lang="ts">
defineProps<{ by?: string }>()
</script>

<template>
  <figure class="quote">
    <blockquote><slot /></blockquote>
    <figcaption v-if="by">{{ by }}</figcaption>
  </figure>
</template>

<style scoped>
.quote {
  margin: 0;
}
.quote blockquote {
  position: relative;
  margin: 0;
  padding: 0;
  border: 0;
  font-family: var(--f-display);
  font-weight: 600;
  font-size: var(--t-quote);
  line-height: 1.1;
  letter-spacing: -0.015em;
  text-wrap: balance;
  quotes: '“' '”';
}
.quote blockquote :deep(p) {
  margin: 0;
  max-width: none;
  text-wrap: balance;
}
/* The opening mark hangs in the margin so the text keeps its left edge. */
.quote blockquote :deep(p:first-child)::before {
  content: open-quote;
  position: absolute;
  right: 100%;
  margin-right: 0.06em;
  color: var(--c-sunflower);
}
.quote blockquote :deep(p:last-child)::after {
  content: close-quote;
}
.quote figcaption {
  margin-top: 22px;
  font-size: var(--t-body);
  color: var(--c-slate);
}
</style>

<style>
/* Unscoped: the dark variant depends on the layout around the component. */
.slidev-layout.is-dark .quote figcaption {
  color: var(--c-haze);
}
</style>
