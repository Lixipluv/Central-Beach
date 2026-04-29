<template>
  <div class="stat-card">
    <div class="stat-card__header">
      <div class="stat-card__icon" :style="{ background: iconBg }">
        <span v-html="icon" />
      </div>
      <div v-if="trend !== undefined" class="stat-card__trend" :class="trend >= 0 ? 'stat-card__trend--up' : 'stat-card__trend--down'">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path :d="trend >= 0 ? 'M6 2L10 6H2L6 2Z' : 'M6 10L2 6H10L6 10Z'" fill="currentColor"/>
        </svg>
        {{ Math.abs(trend) }}%
      </div>
    </div>
    <div class="stat-card__value">
      <span v-if="loading" class="stat-card__skeleton" />
      <span v-else>{{ value }}</span>
    </div>
    <div class="stat-card__label">{{ label }}</div>
    <div v-if="sublabel" class="stat-card__sublabel">{{ sublabel }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  value: string | number
  label: string
  sublabel?: string
  trend?: number
  iconBg?: string
  loading?: boolean
}>()
</script>

<style scoped>
.stat-card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-fast);
}
.stat-card:hover { box-shadow: var(--shadow-md); }

.stat-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.stat-card__icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.stat-card__trend {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  padding: 3px 8px;
  border-radius: var(--radius-full);
}
.stat-card__trend--up { background: rgba(34,197,94,0.1); color: #16a34a; }
.stat-card__trend--down { background: rgba(249,87,56,0.1); color: var(--color-coral); }

.stat-card__value {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-extrabold);
  color: var(--color-text);
  line-height: 1;
  margin-bottom: var(--space-2);
}

.stat-card__skeleton {
  display: block;
  width: 80px;
  height: 36px;
  background: linear-gradient(90deg, var(--color-border) 25%, #f0f0f0 50%, var(--color-border) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}

.stat-card__label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
}
.stat-card__sublabel {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
  margin-top: 2px;
}
</style>
