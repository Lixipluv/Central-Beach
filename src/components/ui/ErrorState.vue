<template>
  <div class="error-state">
    <div class="error-state__icon">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    </div>
    <h3 class="error-state__title">{{ title || 'Something went wrong' }}</h3>
    <p class="error-state__message">{{ message || 'An error occurred. Please try again.' }}</p>
    <button v-if="onRetry" class="error-state__retry" @click="onRetry">
      Retry
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  message?: string
  onRetry?: () => void
}>()
</script>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-16) var(--space-8);
  gap: var(--space-3);
  text-align: center;
}
.error-state__icon { color: var(--color-coral); }
.error-state__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}
.error-state__message {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
}
.error-state__retry {
  margin-top: var(--space-2);
  padding: 8px 20px;
  background: var(--color-coral);
  color: white;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: filter var(--transition-fast);
}
.error-state__retry:hover { filter: brightness(1.1); }
</style>
