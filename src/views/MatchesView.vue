<template>
  <div class="matches-view">
    <PageHeader title="Matches" subtitle="All scheduled and live matches">
      <template #actions>
        <BaseButton variant="secondary" size="sm">Filter</BaseButton>
      </template>
    </PageHeader>

    <!-- Status filter -->
    <div class="matches-view__tabs">
      <button v-for="tab in tabs" :key="tab.value" class="tab-btn" :class="{ 'tab-btn--active': activeTab === tab.value }" @click="activeTab = tab.value">
        {{ tab.label }}
        <span class="tab-btn__count">{{ tabCount(tab.value) }}</span>
      </button>
    </div>

    <BaseCard :no-padding="true">
      <EmptyState v-if="filtered.length === 0" title="No matches found" />
      <MatchTable v-else :matches="filtered" @select="m => $router.push(`/matches/${m.id}`)" />
    </BaseCard>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import MatchTable from '@/components/ui/MatchTable.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { mockMatches } from '@/services/mockData'

const activeTab = ref('all')

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Live', value: 'live' },
  { label: 'Upcoming', value: 'not_started' },
  { label: 'Finished', value: 'finished' },
]

const filtered = computed(() => {
  if (activeTab.value === 'all') return mockMatches
  return mockMatches.filter(m => m.status === activeTab.value)
})

function tabCount(tab: string) {
  if (tab === 'all') return mockMatches.length
  return mockMatches.filter(m => m.status === tab).length
}
</script>

<style scoped>
.matches-view { animation: fadeIn 0.3s ease; }
.matches-view__tabs { display: flex; gap: var(--space-1); margin-bottom: var(--space-6); flex-wrap: wrap; border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-1); }
.tab-btn { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-4); border-radius: var(--radius-md) var(--radius-md) 0 0; font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); color: var(--color-muted); background: transparent; cursor: pointer; border: none; transition: all var(--transition-fast); position: relative; bottom: -1px; border-bottom: 2px solid transparent; }
.tab-btn:hover { color: var(--color-text); }
.tab-btn--active { color: var(--color-coral); border-bottom-color: var(--color-coral); font-weight: var(--font-weight-semibold); }
.tab-btn__count { background: var(--color-background); color: var(--color-muted); font-size: var(--font-size-xs); padding: 1px 6px; border-radius: var(--radius-full); }
.tab-btn--active .tab-btn__count { background: rgba(249,87,56,0.1); color: var(--color-coral); }
</style>
