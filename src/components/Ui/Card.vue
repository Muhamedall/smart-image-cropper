<script setup lang="ts">
defineProps<{
  shadow?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <div class="card" :class="`card--shadow-${shadow}`">
    <slot />
  </div>
</template>

<style scoped lang="scss">
.card {
  background-color: var(--color-bg);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &--shadow-sm {
    box-shadow: var(--shadow-sm);
  }

  &--shadow-md {
    box-shadow: var(--shadow-md);
  }

  &--shadow-lg {
    box-shadow: var(--shadow-lg);
  &:hover {
    transform: translateY(-2px);
  }
}}
</style>