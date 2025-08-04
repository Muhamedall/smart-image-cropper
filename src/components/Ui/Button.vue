<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'outline' | 'text'
  size?: 'small' | 'medium' | 'large'
}>(), {
  variant: 'primary',
  size: 'medium'
})
</script>

<template>
  <button 
    class="button"
    :class="[`button--${variant}`, `button--${size}`]"
  >
    <slot />
  </button>
</template>

<style lang="scss">
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--primary {
    background-color: var(--color-primary);
    color: white;

    &:hover:not(:disabled) {
      background-color: var(--color-primary-hover);
    }
  }

  &--outline {
    background-color: transparent;
    border-color: var(--color-border);
    color: var(--color-text);

    &:hover:not(:disabled) {
      background-color: var(--color-bg-secondary);
    }
  }

  &--text {
    background-color: transparent;
    color: var(--color-primary);
    border: none;

    &:hover:not(:disabled) {
      background-color: var(--color-bg-secondary);
    }
  }

  &--small {
    padding: var(--space-xs) var(--space-sm);
    font-size: 0.875rem;
  }

  &--medium {
    padding: var(--space-sm) var(--space-md);
    font-size: 1rem;
  }

  &--large {
    padding: var(--space-md) var(--space-lg);
    font-size: 1.125rem;
  }
}
</style>