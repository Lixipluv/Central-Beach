<template>
  <div class="competitions-view">
    <PageHeader title="Competitions" subtitle="Browse and manage beach volleyball competitions">
      <template #actions>
        <BaseButton variant="secondary" size="sm">Filter</BaseButton>
        <router-link to="/competitions/create">
          <BaseButton variant="coral" size="sm" :icon="plusIcon">Create Competition</BaseButton>
        </router-link>
      </template>
    </PageHeader>

    <div class="competitions-view__tabs">
      <button v-for="tab in statusTabs" :key="tab.value" class="tab-btn" :class="{ 'tab-btn--active': activeTab === tab.value }" @click="activeTab = tab.value">
        {{ tab.label }}
        <span class="tab-btn__count">{{ tabCount(tab.value) }}</span>
      </button>
    </div>

    <LoadingState v-if="loading" message="Loading competitions..." />
    <ErrorState v-else-if="error" :message="error" />
    <EmptyState v-else-if="filteredComps.length === 0" title="No competitions found" description="Try a different filter or create a new competition.">
      <router-link to="/competitions/create">
        <BaseButton variant="coral" size="md" :icon="plusIcon">Create Competition</BaseButton>
      </router-link>
    </EmptyState>
    <div v-else class="competitions-view__grid">
      <CompetitionCard v-for="comp in filteredComps" :key="comp.id" :competition="comp" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import CompetitionCard from '@/components/ui/CompetitionCard.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { competitionsService } from '@/services/competitionsService'
import type { Competition } from '@/types'

const loading = ref(false)
const error = ref<string | null>(null)
const competitions = ref<Competition[]>([])
const activeTab = ref('all')

const statusTabs = [
  { label: 'All', value: 'all' },
  { label: 'Registration Open', value: 'registration_open' },
  { label: 'Ongoing', value: 'ongoing' },
  { label: 'Future', value: 'future' },
  { label: 'Completed', value: 'completed' },
]

const filteredComps = computed(() => {
  if (activeTab.value === 'all') return competitions.value
  return competitions.value.filter(c => c.status === activeTab.value)
})

function tabCount(tab: string) {
  if (tab === 'all') return competitions.value.length
  return competitions.value.filter(c => c.status === tab).length
}

async function load() {
  loading.value = true
  error.value = null
  try {
    competitions.value = await competitionsService.list()
  } catch {
    error.value = 'Failed to load competitions.'
  } finally {
    loading.value = false
  }
}

onMounted(load)

const plusIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
</script>

<style scoped>
.competitions-view { animation: fadeIn 0.3s ease; }

.competitions-view__tabs {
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
.tab-btn--active { color: var(--color-coral); border-bottom-color: var(--color-coral); font-weight: var(--font-weight-semibold); }
.tab-btn__count {
  background: var(--color-background);
  color: var(--color-muted);
  font-size: var(--font-size-xs);
  padding: 1px 6px;
  border-radius: var(--radius-full);
}
.tab-btn--active .tab-btn__count { background: rgba(249,87,56,0.1); color: var(--color-coral); }

.competitions-view__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--space-5);
}
</style>
