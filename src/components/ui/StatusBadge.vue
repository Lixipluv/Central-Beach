<template>
  <span class="badge" :class="`badge--${variant}`">
    <span v-if="dot" class="badge__dot" />
    <slot>{{ label }}</slot>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status?: string
  label?: string
  dot?: boolean
}>()

const variant = computed(() => {
  switch (props.status) {
    case 'live': return 'live'
    case 'ongoing': return 'success'
    case 'registration_open': return 'info'
    case 'future': return 'neutral'
    case 'completed': return 'muted'
    case 'canceled': return 'danger'
    case 'not_started': return 'neutral'
    case 'finished': return 'muted'
    default: return 'neutral'
  }
})
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  text-transform: capitalize;
  white-space: nowrap;
  letter-spacing: 0.3px;
}

.badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

.badge--live {
  background: rgba(249, 87, 56, 0.12);
  color: var(--color-coral);
  animation: livePulse 2s infinite;
}
.badge--live .badge__dot { animation: pulse 1.5s ease-in-out infinite; }

.badge--success {
  background: rgba(34, 197, 94, 0.12);
  color: #16a34a;
}
.badge--info {
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
}
.badge--neutral {
  background: rgba(139, 147, 154, 0.12);
  color: var(--color-muted);
}
.badge--muted {
  background: rgba(139, 147, 154, 0.08);
  color: #9ca3af;
}
.badge--danger {
  background: rgba(249, 87, 56, 0.10);
  color: var(--color-coral);
}
.badge--warning {
  background: rgba(244, 211, 94, 0.20);
  color: #b45309;
}
</style>
