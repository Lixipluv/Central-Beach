<template>
  <router-link :to="`/events/${event.id}`" class="event-card">
    <div class="event-card__banner" :style="{ background: bannerGradient }">
      <div class="event-card__banner-art">
        <svg viewBox="0 0 200 100" class="event-card__court-art" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="15" width="160" height="70" rx="2" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
          <line x1="100" y1="15" x2="100" y2="85" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
          <line x1="100" y1="25" x2="100" y2="75" stroke="rgba(255,255,255,0.15)" stroke-width="2.5"/>
          <circle cx="150" cy="30" r="12" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
        </svg>
      </div>
      <StatusBadge :status="event.status" :label="formatStatus(event.status)" />
    </div>

    <div class="event-card__body">
      <h3 class="event-card__name">{{ event.name }}</h3>
      <p v-if="event.description" class="event-card__description">{{ truncateDesc(event.description) }}</p>

      <div class="event-card__meta">
        <div class="event-card__meta-item">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {{ event.location.city }}, {{ event.location.state }}
        </div>
        <div class="event-card__meta-item">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          {{ formatDate(event.startDate) }} – {{ formatDate(event.endDate) }}
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Event } from '@/types'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{ event: Event }>()

const gradients = [
  'linear-gradient(135deg, #0D3B66 0%, #1a5a9a 100%)',
  'linear-gradient(135deg, #0D3B66 0%, #EE964B 100%)',
  'linear-gradient(135deg, #F95738 0%, #EE964B 100%)',
  'linear-gradient(135deg, #1a5a9a 0%, #F95738 100%)',
]

const bannerGradient = computed(() => {
  const idx = parseInt(props.event.id.replace(/\D/g, '')) % gradients.length
  return gradients[idx] ?? gradients[0]
})

function formatStatus(status: string) {
  const map: Record<string, string> = {
    future: 'Future',
    registration_open: 'Registration Open',
    ongoing: 'Ongoing',
    completed: 'Completed',
    canceled: 'Canceled',
  }
  return map[status] ?? status
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

function truncateDesc(desc: string) {
  return desc.length > 90 ? desc.slice(0, 90) + '...' : desc
}
</script>

<style scoped>
.event-card {
  display: flex;
  flex-direction: column;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  text-decoration: none;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-sm);
}
.event-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-3px); border-color: transparent; }

.event-card__banner {
  position: relative;
  height: 100px;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  padding: var(--space-3);
  overflow: hidden;
}

.event-card__banner-art {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.event-card__court-art {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.event-card__body {
  padding: var(--space-4);
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.event-card__name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  line-height: var(--line-height-tight);
}

.event-card__description {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
  line-height: var(--line-height-relaxed);
  flex: 1;
}

.event-card__meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: auto;
}

.event-card__meta-item {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}
</style>
