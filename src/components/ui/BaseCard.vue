<template>
  <div class="card" :class="[variant && `card--${variant}`, { 'card--hoverable': hoverable }]">
    <div v-if="$slots.header || title" class="card__header">
      <slot name="header">
        <div class="card__header-content">
          <div>
            <h3 class="card__title">{{ title }}</h3>
            <p v-if="subtitle" class="card__subtitle">{{ subtitle }}</p>
          </div>
          <slot name="header-actions" />
        </div>
      </slot>
    </div>
    <div class="card__body" :class="{ 'card__body--no-padding': noPadding }">
      <slot />
    </div>
    <div v-if="$slots.footer" class="card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
  variant?: 'default' | 'navy' | 'coral' | 'sand'
  hoverable?: boolean
  noPadding?: boolean
}>()
</script>

<style scoped>
.card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}
.card--hoverable {
  transition: box-shadow var(--transition-fast), transform var(--transition-fast);
  cursor: pointer;
}
.card--hoverable:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.card--navy {
  background: var(--color-navy);
  border-color: transparent;
  color: white;
}
.card--coral {
  background: var(--gradient-coral);
  border-color: transparent;
  color: white;
}
.card--sand {
  background: var(--color-sand);
  border-color: rgba(13,59,102,0.1);
}

.card__header {
  padding: var(--space-5) var(--space-6);
  border-bottom: 1px solid var(--color-border);
}
.card--navy .card__header { border-bottom-color: rgba(255,255,255,0.1); }

.card__header-content {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.card__title {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  line-height: var(--line-height-tight);
}
.card--navy .card__title { color: white; }

.card__subtitle {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
  margin-top: 2px;
}
.card--navy .card__subtitle { color: rgba(255,255,255,0.6); }

.card__body {
  padding: var(--space-6);
}
.card__body--no-padding { padding: 0; }

.card__footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border);
  background: var(--color-background);
}
.card--navy .card__footer {
  border-top-color: rgba(255,255,255,0.1);
  background: rgba(0,0,0,0.1);
}
</style>
