<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <svg class="sprout" :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22V11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
    <path d="M12 12.5C12 7.5 8.6 4.2 3.2 4.2c0 5.2 3.6 8.3 8.8 8.3Z" fill="currentColor" />
    <path d="M12 10.5c0-4.3 3-7 8.8-7 0 4.8-3.1 7.4-8.8 7Z" fill="currentColor" />
  </svg>
</template>
