<template>
  <router-link :to="`/competitions/${competition.id}`" class="comp-card" :class="`comp-card--${competition.status}`">
    <div class="comp-card__sport-badge">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M4.93 4.93l4.24 4.24"/><path d="M14.83 9.17l4.24-4.24"/>
        <path d="M14.83 14.83l4.24 4.24"/><path d="M9.17 14.83l-4.24 4.24"/>
        <circle cx="12" cy="12" r="4"/>
      </svg>
      {{ formatSport(competition.sport) }}
    </div>

    <div class="comp-card__header">
      <h3 class="comp-card__name">{{ competition.name }}</h3>
      <StatusBadge :status="competition.status" :label="formatStatus(competition.status)" />
    </div>

    <div class="comp-card__meta">
      <div class="comp-card__meta-item">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        {{ competition.location.city }}, {{ competition.location.state }}
      </div>
      <div class="comp-card__meta-item">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        {{ formatDate(competition.startDate) }} – {{ formatDate(competition.endDate) }}
      </div>
      <div v-if="competition.inscriptionDeadline" class="comp-card__meta-item">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        Deadline: {{ formatDate(competition.inscriptionDeadline) }}
      </div>
    </div>

    <div v-if="competition.maxTeams" class="comp-card__teams">
      <div class="comp-card__teams-header">
        <span class="comp-card__teams-label">Teams registered</span>
        <span class="comp-card__teams-count">{{ competition.registeredTeams ?? 0 }}/{{ competition.maxTeams }}</span>
      </div>
      <div class="comp-card__progress">
        <div
          class="comp-card__progress-fill"
          :style="{ width: `${Math.min((competition.registeredTeams ?? 0) / competition.maxTeams * 100, 100)}%` }"
        />
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import type { Competition } from '@/types'
import StatusBadge from './StatusBadge.vue'

defineProps<{ competition: Competition }>()

function formatSport(s: string) {
  return s === 'beach_volleyball' ? 'Beach Volleyball' : s
}
function formatStatus(s: string) {
  const m: Record<string, string> = { future: 'Future', registration_open: 'Registration Open', ongoing: 'Ongoing', completed: 'Completed', canceled: 'Canceled' }
  return m[s] ?? s
}
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}
</script>

<style scoped>
.comp-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-5);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  text-decoration: none;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}
.comp-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-2px); }

.comp-card--ongoing { border-left: 4px solid var(--color-coral); }
.comp-card--registration_open { border-left: 4px solid var(--color-info); }
.comp-card--future { border-left: 4px solid var(--color-muted); }
.comp-card--completed { border-left: 4px solid var(--color-border); }
.comp-card--canceled { border-left: 4px solid var(--color-border); opacity: 0.7; }

.comp-card__sport-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.comp-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}
.comp-card__name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  line-height: var(--line-height-tight);
  flex: 1;
}

.comp-card__meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.comp-card__meta-item {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}

.comp-card__teams {}
.comp-card__teams-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-1);
}
.comp-card__teams-label { font-size: var(--font-size-xs); color: var(--color-muted); }
.comp-card__teams-count { font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); color: var(--color-text); }

.comp-card__progress {
  height: 5px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}
.comp-card__progress-fill {
  height: 100%;
  background: var(--gradient-coral);
  border-radius: var(--radius-full);
  transition: width 0.6s ease;
}
</style>
