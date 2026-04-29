<template>
  <button
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--loading': loading, 'btn--icon-only': iconOnly }]"
    :disabled="disabled || loading"
    v-bind="$attrs"
  >
    <span v-if="loading" class="btn__spinner" />
    <span v-if="icon && !loading" class="btn__icon" v-html="icon" />
    <span v-if="$slots.default && !iconOnly" class="btn__label"><slot /></span>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'coral' | 'navy'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
  icon?: string
  iconOnly?: boolean
}>()
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-fast);
  cursor: pointer;
  border: 1.5px solid transparent;
  white-space: nowrap;
  font-family: var(--font-family);
}

.btn:disabled { opacity: 0.5; cursor: not-allowed; }

/* Sizes */
.btn--sm { padding: 6px 12px; font-size: var(--font-size-xs); }
.btn--md { padding: 8px 18px; font-size: var(--font-size-sm); }
.btn--lg { padding: 12px 24px; font-size: var(--font-size-base); }
.btn--icon-only.btn--sm { padding: 6px; }
.btn--icon-only.btn--md { padding: 8px; }
.btn--icon-only.btn--lg { padding: 12px; }

/* Variants */
.btn--primary {
  background: var(--color-navy);
  color: white;
  border-color: var(--color-navy);
}
.btn--primary:hover:not(:disabled) {
  background: #0a2d52;
  box-shadow: var(--shadow-md);
}

.btn--coral {
  background: var(--gradient-coral);
  color: white;
  border-color: transparent;
}
.btn--coral:hover:not(:disabled) { box-shadow: var(--shadow-md); filter: brightness(1.05); }

.btn--navy {
  background: var(--gradient-navy);
  color: white;
  border-color: transparent;
}
.btn--navy:hover:not(:disabled) { box-shadow: var(--shadow-md); filter: brightness(1.1); }

.btn--secondary {
  background: var(--color-background);
  color: var(--color-text);
  border-color: var(--color-border);
}
.btn--secondary:hover:not(:disabled) { background: var(--color-white); border-color: var(--color-navy); color: var(--color-navy); }

.btn--outline {
  background: transparent;
  color: var(--color-navy);
  border-color: var(--color-navy);
}
.btn--outline:hover:not(:disabled) { background: var(--color-navy); color: white; }

.btn--ghost {
  background: transparent;
  color: var(--color-muted);
  border-color: transparent;
}
.btn--ghost:hover:not(:disabled) { background: var(--color-background); color: var(--color-text); }

.btn--danger {
  background: var(--color-coral);
  color: white;
  border-color: var(--color-coral);
}
.btn--danger:hover:not(:disabled) { background: #e04426; }

/* Spinner */
.btn__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.btn__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.btn--loading { cursor: wait; }
</style>
