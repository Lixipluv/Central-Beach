<template>
  <div class="events-view">
    <PageHeader title="Events" subtitle="Manage beach volleyball tournament events">
      <template #actions>
        <BaseButton variant="secondary" size="sm" :icon="filterIcon">Filter</BaseButton>
        <router-link to="/events/create">
          <BaseButton variant="coral" size="sm" :icon="plusIcon">Create Event</BaseButton>
        </router-link>
      </template>
    </PageHeader>

    <!-- Filter tabs -->
    <div class="events-view__tabs">
      <button
        v-for="tab in statusTabs"
        :key="tab.value"
        class="tab-btn"
        :class="{ 'tab-btn--active': activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <span class="tab-btn__count">{{ tabCount(tab.value) }}</span>
      </button>
    </div>

    <LoadingState v-if="loading" message="Loading events..." />
    <ErrorState v-else-if="error" :message="error" :on-retry="loadEvents" />
    <EmptyState
      v-else-if="filteredEvents.length === 0"
      title="No events found"
      description="Try a different filter or create a new event."
    >
      <router-link to="/events/create">
        <BaseButton variant="coral" size="md" :icon="plusIcon">Create Event</BaseButton>
      </router-link>
    </EmptyState>
    <div v-else class="events-view__grid">
      <EventCard v-for="event in filteredEvents" :key="event.id" :event="event" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import EventCard from '@/components/ui/EventCard.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { eventsService } from '@/services/eventsService'
import type { Event } from '@/types'

const loading = ref(false)
const error = ref<string | null>(null)
const events = ref<Event[]>([])
const activeTab = ref('all')

const statusTabs = [
  { label: 'All', value: 'all' },
  { label: 'Registration Open', value: 'registration_open' },
  { label: 'Ongoing', value: 'ongoing' },
  { label: 'Future', value: 'future' },
  { label: 'Completed', value: 'completed' },
]

const filteredEvents = computed(() => {
  if (activeTab.value === 'all') return events.value
  return events.value.filter(e => e.status === activeTab.value)
})

function tabCount(tab: string) {
  if (tab === 'all') return events.value.length
  return events.value.filter(e => e.status === tab).length
}

async function loadEvents() {
  loading.value = true
  error.value = null
  try {
    events.value = await eventsService.list()
  } catch (e) {
    error.value = 'Failed to load events. Showing demo data.'
  } finally {
    loading.value = false
  }
}

onMounted(loadEvents)

const plusIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
const filterIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`
</script>

<style scoped>
.events-view { animation: fadeIn 0.3s ease; }

.events-view__tabs {
  display: flex;
  gap: var(--space-1);
  margin-bottom: var(--space-6);
  flex-wrap: wrap;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-1);
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-muted);
  background: transparent;
  cursor: pointer;
  border: none;
  transition: all var(--transition-fast);
  position: relative;
  bottom: -1px;
  border-bottom: 2px solid transparent;
}
.tab-btn:hover { color: var(--color-text); }
.tab-btn--active {
  color: var(--color-coral);
  border-bottom-color: var(--color-coral);
  font-weight: var(--font-weight-semibold);
}

.tab-btn__count {
  background: var(--color-background);
  color: var(--color-muted);
  font-size: var(--font-size-xs);
  padding: 1px 6px;
  border-radius: var(--radius-full);
}
.tab-btn--active .tab-btn__count {
  background: rgba(249,87,56,0.1);
  color: var(--color-coral);
}

.events-view__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-5);
}
</style>
