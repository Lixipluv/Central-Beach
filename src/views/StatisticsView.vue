<template>
  <div class="stats-view">
    <PageHeader title="Statistics" subtitle="Match and team performance analytics" />

    <div class="stats-grid">
      <!-- Overview stats -->
      <div class="stats-row">
        <StatCard
          v-for="card in statCards"
          :key="card.label"
          :icon="card.icon"
          :value="card.value"
          :label="card.label"
          :icon-bg="card.iconBg"
          :trend="card.trend"
        />
      </div>

      <!-- Top performers -->
      <div class="stats-main-grid">
        <BaseCard title="Team Performance" subtitle="Season summary">
          <div class="perf-table">
            <div class="perf-table__header">
              <span>Team</span>
              <span>W</span>
              <span>L</span>
              <span>Sets W</span>
              <span>Sets L</span>
              <span>Win%</span>
            </div>
            <div v-for="team in sortedTeams" :key="team.id" class="perf-row">
              <div class="perf-row__team">
                <div class="perf-row__avatar">{{ team.shortName ?? team.name.slice(0,2) }}</div>
                <div>
                  <div class="perf-row__name">{{ team.name }}</div>
                  <div class="perf-row__loc">{{ team.city }}, {{ team.state }}</div>
                </div>
              </div>
              <span class="perf-row__num">{{ team.stats?.wins }}</span>
              <span class="perf-row__num perf-row__num--loss">{{ team.stats?.losses }}</span>
              <span class="perf-row__num">{{ team.stats?.setsWon }}</span>
              <span class="perf-row__num perf-row__num--loss">{{ team.stats?.setsLost }}</span>
              <div class="perf-row__winbar">
                <div class="perf-row__winbar-fill" :style="{ width: winRate(team.stats?.wins ?? 0, team.stats?.matchesPlayed ?? 0) + '%' }" />
                <span>{{ winRate(team.stats?.wins ?? 0, team.stats?.matchesPlayed ?? 0) }}%</span>
              </div>
            </div>
          </div>
        </BaseCard>

        <div class="stats-side">
          <BaseCard title="Top Win Rates">
            <div class="top-list">
              <div v-for="(team, i) in top3Teams" :key="team.id" class="top-item">
                <div class="top-item__pos" :class="`top-item__pos--${i + 1}`">{{ i + 1 }}</div>
                <div class="top-item__info">
                  <div class="top-item__name">{{ team.name }}</div>
                  <div class="top-item__stat">{{ winRate(team.stats?.wins ?? 0, team.stats?.matchesPlayed ?? 0) }}% win rate</div>
                </div>
                <div class="top-item__wins">{{ team.stats?.wins }}W</div>
              </div>
            </div>
          </BaseCard>

          <BaseCard title="Sets Ratio" subtitle="Sets won vs lost">
            <div class="sets-list">
              <div v-for="team in sortedTeams.slice(0,4)" :key="team.id" class="sets-item">
                <div class="sets-item__name">{{ team.name }}</div>
                <div class="sets-item__bar">
                  <div
                    class="sets-item__won"
                    :style="{ flex: team.stats?.setsWon }"
                  />
                  <div
                    class="sets-item__lost"
                    :style="{ flex: team.stats?.setsLost }"
                  />
                </div>
                <div class="sets-item__ratio">{{ team.stats?.setsWon }}/{{ team.stats?.setsLost }}</div>
              </div>
            </div>
          </BaseCard>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { mockTeams, mockMatches } from '@/services/mockData'

const sortedTeams = computed(() => [...mockTeams].sort((a, b) => (b.stats?.wins ?? 0) - (a.stats?.wins ?? 0)))
const top3Teams = computed(() => sortedTeams.value.slice(0, 3))

function winRate(wins: number, played: number) {
  if (!played) return 0
  return Math.round((wins / played) * 100)
}

const totalSets = computed(() => mockTeams.reduce((s, t) => s + (t.stats?.setsWon ?? 0), 0))
const totalPoints = computed(() => mockTeams.reduce((s, t) => s + (t.stats?.pointsWon ?? 0), 0))

const statCards = computed(() => [
  { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, value: mockTeams.length, label: 'Total Teams', iconBg: 'linear-gradient(135deg, #0D3B66, #1a5a9a)', trend: 8 },
  { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l4.24 4.24"/><path d="M14.83 9.17l4.24-4.24"/><path d="M14.83 14.83l4.24 4.24"/><path d="M9.17 14.83l-4.24 4.24"/><circle cx="12" cy="12" r="4"/></svg>`, value: mockMatches.length, label: 'Matches Played', iconBg: 'linear-gradient(135deg, #EE964B, #F4D35E)', trend: 15 },
  { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`, value: totalSets.value, label: 'Total Sets Played', iconBg: 'linear-gradient(135deg, #22C55E, #16a34a)' },
  { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`, value: totalPoints.value, label: 'Points Scored', iconBg: 'linear-gradient(135deg, #F95738, #EE964B)' },
])
</script>

<style scoped>
.stats-view { animation: fadeIn 0.3s ease; }
.stats-grid { display: flex; flex-direction: column; gap: var(--space-6); }
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-4); }
.stats-main-grid { display: grid; grid-template-columns: 1fr 320px; gap: var(--space-6); align-items: start; }
.stats-side { display: flex; flex-direction: column; gap: var(--space-5); }

.perf-table { display: flex; flex-direction: column; }
.perf-table__header { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1.5fr; padding: var(--space-2) var(--space-3); font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid var(--color-border); }
.perf-row { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1.5fr; align-items: center; padding: var(--space-3) var(--space-3); border-bottom: 1px solid var(--color-border); transition: background var(--transition-fast); }
.perf-row:last-child { border-bottom: none; }
.perf-row:hover { background: var(--color-background); }
.perf-row__team { display: flex; align-items: center; gap: var(--space-3); }
.perf-row__avatar { width: 32px; height: 32px; background: rgba(13,59,102,0.1); color: var(--color-navy); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.perf-row__name { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.perf-row__loc { font-size: var(--font-size-xs); color: var(--color-muted); }
.perf-row__num { font-size: var(--font-size-sm); font-weight: var(--font-weight-bold); color: var(--color-text); text-align: center; }
.perf-row__num--loss { color: var(--color-muted); }
.perf-row__winbar { display: flex; align-items: center; gap: var(--space-2); }
.perf-row__winbar-fill { height: 6px; background: var(--gradient-coral); border-radius: var(--radius-full); flex: 1; max-width: 60px; transition: width 0.6s ease; }

.top-list { display: flex; flex-direction: column; gap: var(--space-3); }
.top-item { display: flex; align-items: center; gap: var(--space-3); }
.top-item__pos { width: 28px; height: 28px; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-sm); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.top-item__pos--1 { background: var(--color-yellow); color: var(--color-navy); }
.top-item__pos--2 { background: var(--color-border); color: var(--color-text); }
.top-item__pos--3 { background: rgba(238,150,75,0.2); color: var(--color-orange); }
.top-item__info { flex: 1; }
.top-item__name { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.top-item__stat { font-size: var(--font-size-xs); color: var(--color-muted); }
.top-item__wins { font-size: var(--font-size-base); font-weight: var(--font-weight-bold); color: var(--color-coral); }

.sets-list { display: flex; flex-direction: column; gap: var(--space-3); }
.sets-item {}
.sets-item__name { font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); color: var(--color-text); margin-bottom: var(--space-1); }
.sets-item__bar { display: flex; height: 8px; border-radius: var(--radius-full); overflow: hidden; margin-bottom: 2px; }
.sets-item__won { background: var(--color-navy); }
.sets-item__lost { background: var(--color-border); }
.sets-item__ratio { font-size: var(--font-size-xs); color: var(--color-muted); }

@media (max-width: 1100px) { .stats-row { grid-template-columns: repeat(2, 1fr); } .stats-main-grid { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .stats-row { grid-template-columns: 1fr 1fr; } }
</style>
