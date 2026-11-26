<template>
  <div class="slidev-layout divider is-dark display-h1">
    <div class="divider-inner">
      <slot />
    </div>
  </div>
</template>

<style>
.slidev-layout.divider .divider-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  max-width: 780px;
  padding-bottom: 20px;
}
.slidev-layout.divider p {
  margin-top: 18px;
  font-size: var(--t-body-lg);
  line-height: 1.3;
  color: var(--c-sage);
}
</style>
