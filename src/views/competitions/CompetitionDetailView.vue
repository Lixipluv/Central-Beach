<template>
  <div class="comp-detail">
    <PageHeader :title="comp?.name || 'Competition'" :subtitle="comp ? formatSport(comp.sport) : ''">
      <template #back>
        <router-link to="/competitions" class="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          Back to Competitions
        </router-link>
      </template>
      <template #actions>
        <StatusBadge v-if="comp" :status="comp.status" :label="formatStatus(comp.status)" />
        <BaseButton variant="secondary" size="sm">Edit</BaseButton>
        <BaseButton variant="danger" size="sm" @click="showDeleteConfirm = true">Delete</BaseButton>
      </template>
    </PageHeader>

    <LoadingState v-if="loading" />
    <ErrorState v-else-if="error" :message="error" />

    <div v-else-if="comp" class="comp-detail__layout">
      <div class="comp-detail__main">
        <BaseCard title="Competition Details">
          <div class="info-grid">
            <div class="info-item">
              <span class="info-item__label">Name</span>
              <span class="info-item__value">{{ comp.name }}</span>
            </div>
            <div class="info-item">
              <span class="info-item__label">Sport</span>
              <span class="info-item__value sport-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l4.24 4.24"/><path d="M14.83 9.17l4.24-4.24"/><path d="M14.83 14.83l4.24 4.24"/><path d="M9.17 14.83l-4.24 4.24"/><circle cx="12" cy="12" r="4"/></svg>
                {{ formatSport(comp.sport) }}
              </span>
            </div>
            <div class="info-item">
              <span class="info-item__label">Location</span>
              <span class="info-item__value">{{ comp.location.venue ? comp.location.venue + ', ' : '' }}{{ comp.location.city }}, {{ comp.location.state }}</span>
            </div>
            <div class="info-item">
              <span class="info-item__label">Status</span>
              <StatusBadge :status="comp.status" :label="formatStatus(comp.status)" />
            </div>
            <div v-if="comp.inscriptionDeadline" class="info-item">
              <span class="info-item__label">Registration Deadline</span>
              <span class="info-item__value">{{ formatDate(comp.inscriptionDeadline) }}</span>
            </div>
            <div class="info-item">
              <span class="info-item__label">Start Date</span>
              <span class="info-item__value">{{ formatDate(comp.startDate) }}</span>
            </div>
            <div class="info-item">
              <span class="info-item__label">End Date</span>
              <span class="info-item__value">{{ formatDate(comp.endDate) }}</span>
            </div>
            <div v-if="comp.maxTeams" class="info-item">
              <span class="info-item__label">Team Capacity</span>
              <span class="info-item__value">{{ comp.registeredTeams ?? 0 }} / {{ comp.maxTeams }}</span>
            </div>
            <div v-if="comp.description" class="info-item info-item--full">
              <span class="info-item__label">Description</span>
              <span class="info-item__value">{{ comp.description }}</span>
            </div>
          </div>

          <!-- Registration progress -->
          <div v-if="comp.maxTeams" class="info-progress">
            <div class="info-progress__header">
              <span>Registration Progress</span>
              <span>{{ registrationPercent }}%</span>
            </div>
            <div class="info-progress__bar">
              <div class="info-progress__fill" :style="{ width: `${registrationPercent}%` }" />
            </div>
          </div>
        </BaseCard>

        <!-- Matches in this competition -->
        <BaseCard title="Matches" subtitle="All matches in this competition">
          <template #header-actions>
            <router-link to="/matches">
              <BaseButton variant="outline" size="sm">View All Matches</BaseButton>
            </router-link>
          </template>
          <EmptyState v-if="compMatches.length === 0" title="No matches scheduled" description="Matches will appear here once scheduled." />
          <MatchTable v-else :matches="compMatches" @select="m => $router.push(`/matches/${m.id}`)" />
        </BaseCard>
      </div>

      <div class="comp-detail__side">
        <!-- Teams -->
        <BaseCard title="Teams" :subtitle="`${comp.registeredTeams ?? 0} registered`">
          <div class="teams-list">
            <div v-for="team in compTeams.slice(0, 6)" :key="team.id" class="team-item">
              <div class="team-item__avatar">{{ team.shortName ?? team.name.slice(0,2) }}</div>
              <div class="team-item__info">
                <div class="team-item__name">{{ team.name }}</div>
                <div class="team-item__loc">{{ team.city }}, {{ team.state }}</div>
              </div>
            </div>
            <EmptyState v-if="compTeams.length === 0" title="No teams yet" />
          </div>
        </BaseCard>

        <BaseCard title="Quick Actions">
          <div class="quick-actions-list">
            <router-link to="/live" class="qa-item">
              <div class="qa-item__icon" style="background: rgba(249,87,56,0.1); color: var(--color-coral);">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
              <span>Open Scorekeeper</span>
            </router-link>
            <router-link to="/rankings" class="qa-item">
              <div class="qa-item__icon" style="background: rgba(13,59,102,0.1); color: var(--color-navy);">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21l4-4 4 4M3 7l5 5 4-4 4 3 5-5"/></svg>
              </div>
              <span>View Rankings</span>
            </router-link>
          </div>
        </BaseCard>
      </div>
    </div>

    <!-- Delete confirm -->
    <transition name="fade">
      <div v-if="showDeleteConfirm" class="modal-overlay" @click.self="showDeleteConfirm = false">
        <div class="modal">
          <h3>Delete Competition?</h3>
          <p>This action cannot be undone. All related data will be removed.</p>
          <div class="modal-actions">
            <BaseButton variant="secondary" @click="showDeleteConfirm = false">Cancel</BaseButton>
            <BaseButton variant="danger" :loading="deleting" @click="deleteComp">Delete</BaseButton>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import MatchTable from '@/components/ui/MatchTable.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { competitionsService } from '@/services/competitionsService'
import { mockMatches, mockTeams } from '@/services/mockData'
import type { Competition } from '@/types'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const error = ref<string | null>(null)
const deleting = ref(false)
const showDeleteConfirm = ref(false)
const comp = ref<Competition | null>(null)

const compMatches = computed(() => mockMatches.filter(m => m.competitionId === comp.value?.id))
const compTeams = computed(() => mockTeams.slice(0, comp.value?.registeredTeams ?? 0))
const registrationPercent = computed(() => {
  if (!comp.value?.maxTeams) return 0
  return Math.round(((comp.value.registeredTeams ?? 0) / comp.value.maxTeams) * 100)
})

function formatSport(s: string) {
  return s === 'beach_volleyball' ? 'Beach Volleyball' : s
}
function formatStatus(s: string) {
  const m: Record<string, string> = { future: 'Future', registration_open: 'Registration Open', ongoing: 'Ongoing', completed: 'Completed', canceled: 'Canceled' }
  return m[s] ?? s
}
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

async function deleteComp() {
  if (!comp.value) return
  deleting.value = true
  try {
    await competitionsService.delete(comp.value.id)
    router.push('/competitions')
  } catch {
    error.value = 'Failed to delete.'
  } finally {
    deleting.value = false
    showDeleteConfirm.value = false
  }
}

async function load() {
  loading.value = true
  try {
    comp.value = await competitionsService.get(route.params.id as string)
  } catch {
    error.value = 'Failed to load competition.'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.comp-detail { animation: fadeIn 0.3s ease; }

.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--color-muted);
  transition: color var(--transition-fast);
}
.back-link:hover { color: var(--color-coral); }

.comp-detail__layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: var(--space-6);
  align-items: start;
}
.comp-detail__main { display: flex; flex-direction: column; gap: var(--space-5); }
.comp-detail__side { display: flex; flex-direction: column; gap: var(--space-5); }

.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-5); margin-bottom: var(--space-5); }
.info-item { display: flex; flex-direction: column; gap: 4px; }
.info-item--full { grid-column: 1 / -1; }
.info-item__label { font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); text-transform: uppercase; letter-spacing: 0.5px; color: var(--color-muted); }
.info-item__value { font-size: var(--font-size-sm); color: var(--color-text); font-weight: var(--font-weight-medium); }
.sport-badge { display: inline-flex; align-items: center; gap: var(--space-1); }

.info-progress { border-top: 1px solid var(--color-border); padding-top: var(--space-4); }
.info-progress__header { display: flex; justify-content: space-between; font-size: var(--font-size-sm); color: var(--color-muted); margin-bottom: var(--space-2); }
.info-progress__bar { height: 8px; background: var(--color-border); border-radius: var(--radius-full); overflow: hidden; }
.info-progress__fill { height: 100%; background: var(--gradient-coral); border-radius: var(--radius-full); transition: width 0.6s ease; }

.teams-list { display: flex; flex-direction: column; gap: var(--space-2); }
.team-item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2); border-radius: var(--radius-md); transition: background var(--transition-fast); }
.team-item:hover { background: var(--color-background); }
.team-item__avatar { width: 36px; height: 36px; background: rgba(13,59,102,0.1); color: var(--color-navy); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.team-item__name { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.team-item__loc { font-size: var(--font-size-xs); color: var(--color-muted); }

.quick-actions-list { display: flex; flex-direction: column; gap: var(--space-2); }
.qa-item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3); border-radius: var(--radius-md); text-decoration: none; transition: background var(--transition-fast); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); color: var(--color-text); }
.qa-item:hover { background: var(--color-background); }
.qa-item__icon { width: 32px; height: 32px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.modal { background: white; border-radius: var(--radius-2xl); padding: var(--space-8); max-width: 400px; width: 90%; text-align: center; }
.modal h3 { font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); margin-bottom: var(--space-3); }
.modal p { font-size: var(--font-size-sm); color: var(--color-muted); margin-bottom: var(--space-6); }
.modal-actions { display: flex; gap: var(--space-3); justify-content: center; }

@media (max-width: 900px) {
  .comp-detail__layout { grid-template-columns: 1fr; }
  .info-grid { grid-template-columns: 1fr; }
}
</style>
