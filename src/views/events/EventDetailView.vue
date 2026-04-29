<template>
  <div class="event-detail">
    <PageHeader :title="event?.name || 'Event'" :subtitle="event?.location ? `${event.location.city}, ${event.location.state}` : ''">
      <template #back>
        <router-link to="/events" class="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          Back to Events
        </router-link>
      </template>
      <template #actions>
        <StatusBadge v-if="event" :status="event.status" :label="formatStatus(event.status)" />
        <BaseButton variant="secondary" size="sm">Edit Event</BaseButton>
      </template>
    </PageHeader>

    <LoadingState v-if="loading" message="Loading event..." />
    <ErrorState v-else-if="error" :message="error" />

    <div v-else-if="event" class="event-detail__grid">
      <!-- Left: main info -->
      <div class="event-detail__main">
        <BaseCard title="Event Information">
          <div class="info-grid">
            <div class="info-item">
              <span class="info-item__label">Event Name</span>
              <span class="info-item__value">{{ event.name }}</span>
            </div>
            <div class="info-item">
              <span class="info-item__label">Status</span>
              <StatusBadge :status="event.status" :label="formatStatus(event.status)" />
            </div>
            <div class="info-item">
              <span class="info-item__label">Location</span>
              <span class="info-item__value">
                {{ event.location.venue ? event.location.venue + ', ' : '' }}{{ event.location.city }}, {{ event.location.state }}, {{ event.location.country }}
              </span>
            </div>
            <div class="info-item">
              <span class="info-item__label">Start Date</span>
              <span class="info-item__value">{{ formatDate(event.startDate) }}</span>
            </div>
            <div class="info-item">
              <span class="info-item__label">End Date</span>
              <span class="info-item__value">{{ formatDate(event.endDate) }}</span>
            </div>
            <div v-if="event.description" class="info-item info-item--full">
              <span class="info-item__label">Description</span>
              <span class="info-item__value">{{ event.description }}</span>
            </div>
          </div>
        </BaseCard>

        <!-- Related competitions -->
        <BaseCard title="Competitions" :subtitle="`${relatedCompetitions.length} competitions in this event`">
          <template #header-actions>
            <router-link to="/competitions/create">
              <BaseButton variant="outline" size="sm">Add Competition</BaseButton>
            </router-link>
          </template>
          <EmptyState v-if="relatedCompetitions.length === 0" title="No competitions yet" description="Add a competition to this event." />
          <div v-else class="comp-table">
            <div v-for="comp in relatedCompetitions" :key="comp.id" class="comp-row">
              <div class="comp-row__info">
                <div class="comp-row__name">{{ comp.name }}</div>
                <div class="comp-row__sport">{{ formatSport(comp.sport) }}</div>
              </div>
              <div class="comp-row__stats">
                <span class="comp-row__teams">{{ comp.registeredTeams }}/{{ comp.maxTeams ?? '?' }} teams</span>
                <StatusBadge :status="comp.status" :label="formatStatus(comp.status)" />
              </div>
              <router-link :to="`/competitions/${comp.id}`">
                <BaseButton variant="ghost" size="sm">View</BaseButton>
              </router-link>
            </div>
          </div>
        </BaseCard>
      </div>

      <!-- Right: sidebar -->
      <div class="event-detail__side">
        <BaseCard title="Event Timeline">
          <div class="timeline">
            <div class="timeline-item" :class="{ 'timeline-item--done': isDatePast(event.startDate) }">
              <div class="timeline-item__dot" />
              <div>
                <div class="timeline-item__label">Start Date</div>
                <div class="timeline-item__date">{{ formatDate(event.startDate) }}</div>
              </div>
            </div>
            <div class="timeline-item" :class="{ 'timeline-item--done': isDatePast(event.endDate) }">
              <div class="timeline-item__dot" />
              <div>
                <div class="timeline-item__label">End Date</div>
                <div class="timeline-item__date">{{ formatDate(event.endDate) }}</div>
              </div>
            </div>
          </div>
        </BaseCard>

        <BaseCard title="Quick Stats">
          <div class="quick-stats">
            <div class="quick-stat">
              <span class="quick-stat__num">{{ relatedCompetitions.length }}</span>
              <span class="quick-stat__label">Competitions</span>
            </div>
            <div class="quick-stat">
              <span class="quick-stat__num">{{ totalTeams }}</span>
              <span class="quick-stat__label">Teams</span>
            </div>
            <div class="quick-stat">
              <span class="quick-stat__num">{{ daysLeft }}</span>
              <span class="quick-stat__label">{{ daysLeft >= 0 ? 'Days Left' : 'Days Ago' }}</span>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { eventsService } from '@/services/eventsService'
import { mockCompetitions } from '@/services/mockData'
import type { Event, Competition } from '@/types'

const route = useRoute()
const loading = ref(false)
const error = ref<string | null>(null)
const event = ref<Event | null>(null)

const relatedCompetitions = computed<Competition[]>(() =>
  mockCompetitions.filter(c => c.eventId === event.value?.id)
)

const totalTeams = computed(() => relatedCompetitions.value.reduce((sum, c) => sum + (c.registeredTeams ?? 0), 0))

const daysLeft = computed(() => {
  if (!event.value) return 0
  const end = new Date(event.value.endDate)
  const now = new Date()
  return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
})

function isDatePast(iso: string) {
  return new Date(iso) < new Date()
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

function formatStatus(s: string) {
  const m: Record<string, string> = { future: 'Future', registration_open: 'Registration Open', ongoing: 'Ongoing', completed: 'Completed', canceled: 'Canceled' }
  return m[s] ?? s
}

function formatSport(s: string) {
  const m: Record<string, string> = { beach_volleyball: 'Beach Volleyball', volleyball: 'Volleyball' }
  return m[s] ?? s
}

async function loadEvent() {
  loading.value = true
  error.value = null
  try {
    event.value = await eventsService.get(route.params.id as string)
  } catch {
    error.value = 'Failed to load event.'
  } finally {
    loading.value = false
  }
}

onMounted(loadEvent)
</script>

<style scoped>
.event-detail { animation: fadeIn 0.3s ease; }

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--color-muted);
  transition: color var(--transition-fast);
}
.back-link:hover { color: var(--color-coral); }

.event-detail__grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: var(--space-6);
  align-items: start;
}
.event-detail__main { display: flex; flex-direction: column; gap: var(--space-5); }
.event-detail__side { display: flex; flex-direction: column; gap: var(--space-5); }

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
}
.info-item { display: flex; flex-direction: column; gap: 4px; }
.info-item--full { grid-column: 1 / -1; }
.info-item__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-muted);
}
.info-item__value {
  font-size: var(--font-size-sm);
  color: var(--color-text);
  font-weight: var(--font-weight-medium);
}

.comp-table { display: flex; flex-direction: column; gap: var(--space-2); }
.comp-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}
.comp-row:hover { background: var(--color-background); }
.comp-row__info { flex: 1; }
.comp-row__name { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.comp-row__sport { font-size: var(--font-size-xs); color: var(--color-muted); margin-top: 1px; }
.comp-row__stats { display: flex; align-items: center; gap: var(--space-3); }
.comp-row__teams { font-size: var(--font-size-xs); color: var(--color-muted); }

.timeline { display: flex; flex-direction: column; gap: var(--space-4); }
.timeline-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  opacity: 0.5;
}
.timeline-item--done { opacity: 1; }
.timeline-item__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-border);
  margin-top: 4px;
  flex-shrink: 0;
}
.timeline-item--done .timeline-item__dot { background: var(--color-coral); }
.timeline-item__label { font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); text-transform: uppercase; letter-spacing: 0.5px; color: var(--color-muted); }
.timeline-item__date { font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); color: var(--color-text); }

.quick-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); }
.quick-stat { text-align: center; }
.quick-stat__num { display: block; font-size: var(--font-size-2xl); font-weight: var(--font-weight-extrabold); color: var(--color-navy); }
.quick-stat__label { font-size: var(--font-size-xs); color: var(--color-muted); }

@media (max-width: 900px) {
  .event-detail__grid { grid-template-columns: 1fr; }
  .info-grid { grid-template-columns: 1fr; }
}
</style>
