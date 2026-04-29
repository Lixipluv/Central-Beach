<template>
  <div class="dashboard">
    <DashboardHero :stats="stats" />

    <!-- Stat Cards -->
    <div class="dashboard__stats-grid">
      <StatCard
        v-for="card in statCards"
        :key="card.label"
        :icon="card.icon"
        :value="card.value"
        :label="card.label"
        :sublabel="card.sublabel"
        :trend="card.trend"
        :icon-bg="card.iconBg"
        :loading="loadingStats"
      />
    </div>

    <!-- Main content grid -->
    <div class="dashboard__grid">
      <!-- Left column -->
      <div class="dashboard__col-main">
        <!-- Featured live match -->
        <div v-if="liveMatch">
          <div class="dashboard__section-header">
            <h2 class="dashboard__section-title">Featured Live Match</h2>
            <router-link to="/matches" class="dashboard__view-all">View all matches →</router-link>
          </div>
          <LiveMatchCard :match="liveMatch" />
        </div>

        <!-- Upcoming matches -->
        <BaseCard title="Upcoming Matches" subtitle="Next scheduled matches" class="dashboard__upcoming">
          <template #header-actions>
            <router-link to="/matches">
              <BaseButton variant="ghost" size="sm">View all</BaseButton>
            </router-link>
          </template>
          <template #default>
            <LoadingState v-if="loadingMatches" message="Loading matches..." />
            <EmptyState
              v-else-if="upcomingMatches.length === 0"
              title="No upcoming matches"
              description="There are no scheduled matches at the moment."
            />
            <MatchTable v-else :matches="upcomingMatches" @select="goToMatch" />
          </template>
        </BaseCard>
      </div>

      <!-- Right column -->
      <div class="dashboard__col-side">
        <!-- Quick actions -->
        <BaseCard title="Quick Actions" class="dashboard__quick-actions">
          <div class="quick-actions">
            <router-link to="/events/create" class="quick-action">
              <div class="quick-action__icon" style="background: rgba(13,59,102,0.1); color: var(--color-navy);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <div>
                <div class="quick-action__label">Create Event</div>
                <div class="quick-action__sub">New tournament event</div>
              </div>
            </router-link>
            <router-link to="/competitions/create" class="quick-action">
              <div class="quick-action__icon" style="background: rgba(238,150,75,0.1); color: var(--color-orange);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/></svg>
              </div>
              <div>
                <div class="quick-action__label">Create Competition</div>
                <div class="quick-action__sub">Set up a competition</div>
              </div>
            </router-link>
            <router-link to="/live" class="quick-action">
              <div class="quick-action__icon" style="background: rgba(249,87,56,0.1); color: var(--color-coral);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
              <div>
                <div class="quick-action__label">Live Scorekeeper</div>
                <div class="quick-action__sub">Open scoring tool</div>
              </div>
            </router-link>
            <router-link to="/teams" class="quick-action">
              <div class="quick-action__icon" style="background: rgba(34,197,94,0.1); color: #16a34a;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <div class="quick-action__label">Register Team</div>
                <div class="quick-action__sub">Add a new team</div>
              </div>
            </router-link>
          </div>
        </BaseCard>

        <!-- Recent competitions -->
        <BaseCard title="Active Competitions" class="dashboard__competitions">
          <template #header-actions>
            <router-link to="/competitions">
              <BaseButton variant="ghost" size="sm">View all</BaseButton>
            </router-link>
          </template>
          <LoadingState v-if="loadingComps" message="Loading..." />
          <div v-else class="comp-list">
            <router-link
              v-for="comp in activeCompetitions"
              :key="comp.id"
              :to="`/competitions/${comp.id}`"
              class="comp-item"
            >
              <div class="comp-item__top">
                <div class="comp-item__name">{{ comp.name }}</div>
                <StatusBadge :status="comp.status" :label="formatStatus(comp.status)" />
              </div>
              <div class="comp-item__meta">
                <span>{{ comp.location.city }}, {{ comp.location.state }}</span>
                <span>·</span>
                <span>{{ comp.registeredTeams }}/{{ comp.maxTeams ?? '?' }} teams</span>
              </div>
              <div v-if="comp.maxTeams" class="comp-item__progress">
                <div class="comp-item__progress-bar" :style="{ width: `${Math.min((comp.registeredTeams ?? 0) / comp.maxTeams * 100, 100)}%` }" />
              </div>
            </router-link>
          </div>
        </BaseCard>

        <!-- Recent events -->
        <BaseCard title="Recent Events">
          <template #header-actions>
            <router-link to="/events">
              <BaseButton variant="ghost" size="sm">View all</BaseButton>
            </router-link>
          </template>
          <div class="event-list">
            <router-link
              v-for="event in recentEvents"
              :key="event.id"
              :to="`/events/${event.id}`"
              class="event-item"
            >
              <div class="event-item__dot" :class="`event-item__dot--${event.status}`" />
              <div class="event-item__content">
                <div class="event-item__name">{{ event.name }}</div>
                <div class="event-item__meta">{{ event.location.city }}, {{ event.location.state }} · {{ formatDate(event.startDate) }}</div>
              </div>
              <StatusBadge :status="event.status" :label="formatStatus(event.status)" />
            </router-link>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DashboardHero from '@/components/dashboard/DashboardHero.vue'
import LiveMatchCard from '@/components/dashboard/LiveMatchCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import MatchTable from '@/components/ui/MatchTable.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { mockDashboardStats, mockMatches, mockCompetitions, mockEvents } from '@/services/mockData'
import type { Match } from '@/types'

const router = useRouter()
const loadingStats = ref(false)
const loadingMatches = ref(false)
const loadingComps = ref(false)

const stats = ref(mockDashboardStats)
const matches = ref(mockMatches)
const competitions = ref(mockCompetitions)
const events = ref(mockEvents)

const liveMatch = computed(() => matches.value.find(m => m.status === 'live'))
const upcomingMatches = computed(() => matches.value.filter(m => m.status !== 'live').slice(0, 5))
const activeCompetitions = computed(() => competitions.value.filter(c => ['ongoing', 'registration_open'].includes(c.status)).slice(0, 4))
const recentEvents = computed(() => [...events.value].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 4))

const statCards = computed(() => [
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    value: stats.value.activeEvents,
    label: 'Active Events',
    sublabel: 'Currently running',
    iconBg: 'linear-gradient(135deg, #0D3B66, #1a5a9a)',
    trend: 25,
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/></svg>`,
    value: stats.value.ongoingCompetitions,
    label: 'Competitions',
    sublabel: 'Ongoing this season',
    iconBg: 'linear-gradient(135deg, #EE964B, #F4D35E)',
    trend: 12,
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    value: stats.value.registeredTeams,
    label: 'Registered Teams',
    sublabel: 'Across all competitions',
    iconBg: 'linear-gradient(135deg, #22C55E, #16a34a)',
    trend: 8,
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`,
    value: stats.value.liveMatches,
    label: 'Live Matches',
    sublabel: 'Playing right now',
    iconBg: 'linear-gradient(135deg, #F95738, #EE964B)',
  },
])

function goToMatch(match: Match) {
  router.push(`/matches/${match.id}`)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatStatus(status: string) {
  const map: Record<string, string> = {
    future: 'Future',
    registration_open: 'Registration Open',
    ongoing: 'Ongoing',
    completed: 'Completed',
    canceled: 'Canceled',
    not_started: 'Not Started',
    live: 'Live',
    finished: 'Finished',
  }
  return map[status] ?? status
}

onMounted(() => {
  // Stats would normally be fetched from API
})
</script>

<style scoped>
.dashboard { animation: fadeIn 0.3s ease; }

.dashboard__stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.dashboard__grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: var(--space-6);
  align-items: start;
}

.dashboard__col-main { display: flex; flex-direction: column; gap: var(--space-6); }
.dashboard__col-side { display: flex; flex-direction: column; gap: var(--space-5); }

.dashboard__section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}
.dashboard__section-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}
.dashboard__view-all {
  font-size: var(--font-size-sm);
  color: var(--color-coral);
  font-weight: var(--font-weight-medium);
  transition: color var(--transition-fast);
}
.dashboard__view-all:hover { color: var(--color-navy); }

/* Quick actions */
.quick-actions { display: flex; flex-direction: column; gap: var(--space-1); }

.quick-action {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  transition: background var(--transition-fast);
  text-decoration: none;
}
.quick-action:hover { background: var(--color-background); }

.quick-action__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.quick-action__label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}
.quick-action__sub {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}

/* Competition list */
.comp-list { display: flex; flex-direction: column; gap: var(--space-3); }

.comp-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  text-decoration: none;
  transition: all var(--transition-fast);
}
.comp-item:hover { border-color: var(--color-orange); background: rgba(238,150,75,0.04); }

.comp-item__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}
.comp-item__name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  line-height: var(--line-height-tight);
}
.comp-item__meta {
  display: flex;
  gap: var(--space-2);
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}
.comp-item__progress {
  height: 4px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}
.comp-item__progress-bar {
  height: 100%;
  background: var(--gradient-coral);
  border-radius: var(--radius-full);
  transition: width 0.6s ease;
}

/* Event list */
.event-list { display: flex; flex-direction: column; gap: var(--space-1); }

.event-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: background var(--transition-fast);
}
.event-item:hover { background: var(--color-background); }

.event-item__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.event-item__dot--ongoing { background: var(--color-success); }
.event-item__dot--registration_open { background: var(--color-info); }
.event-item__dot--future { background: var(--color-muted); }
.event-item__dot--completed { background: var(--color-border); }
.event-item__dot--canceled { background: var(--color-coral); }

.event-item__content { flex: 1; min-width: 0; }
.event-item__name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.event-item__meta {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
  margin-top: 1px;
}

@media (max-width: 1200px) {
  .dashboard__stats-grid { grid-template-columns: repeat(2, 1fr); }
  .dashboard__grid { grid-template-columns: 1fr; }
  .dashboard__col-side { display: grid; grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .dashboard__stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-3); }
  .dashboard__col-side { grid-template-columns: 1fr; }
}
</style>
