<script setup lang="ts">
defineProps<{
  value: number
}>()
</script>

<template>
  <div class="progress-bar">
    <div 
      class="progress-bar__fill" 
      :style="{ width: `${value}%` }"
    />
  </div>
</template>

<style scoped lang="scss">
.progress-bar {
  height: 6px;
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-top: 1rem;
}

.progress-bar__fill {
  height: 100%;
  background-color: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width 0.3s ease;
}
</style>