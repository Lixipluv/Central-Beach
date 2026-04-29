<template>
  <div class="loading-state">
    <div class="loading-state__spinner" />
    <p class="loading-state__text">{{ message || 'Loading...' }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ message?: string }>()
</script>

<style scoped>
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-16);
  gap: var(--space-4);
}
.loading-state__spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-coral);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.loading-state__text {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
}
</style>
