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
  font-weight: 300;
  font-stretch: var(--f-width-display);
  font-size: var(--t-quote);
  line-height: 1.12;
  letter-spacing: -0.01em;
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
  margin-right: 0.04em;
}
.quote blockquote :deep(p:last-child)::after {
  content: close-quote;
}
.quote figcaption {
  margin-top: 22px;
  font-size: var(--t-body);
  color: var(--c-moss);
}
</style>

<style>
/* Unscoped: the dark variant depends on the layout around the component. */
.slidev-layout.is-dark .quote figcaption {
  color: var(--c-sage);
}
</style>
