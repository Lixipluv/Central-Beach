<template>
  <div class="teams-view">
    <PageHeader title="Teams" subtitle="All registered beach volleyball teams">
      <template #actions>
        <BaseButton variant="coral" size="sm" :icon="plusIcon">Register Team</BaseButton>
      </template>
    </PageHeader>

    <div class="teams-grid">
      <div v-for="team in teams" :key="team.id" class="team-card">
        <div class="team-card__header">
          <div class="team-card__avatar">{{ team.shortName ?? team.name.slice(0,2) }}</div>
          <div>
            <h3 class="team-card__name">{{ team.name }}</h3>
            <p class="team-card__location">{{ team.city }}, {{ team.state }}</p>
          </div>
          <div class="team-card__rank" v-if="team.stats?.ranking">
            <span class="rank-num">#{{ team.stats.ranking }}</span>
          </div>
        </div>

        <div class="team-card__stats" v-if="team.stats">
          <div class="stat"><span class="stat__num">{{ team.stats.wins }}</span><span class="stat__label">Wins</span></div>
          <div class="stat"><span class="stat__num">{{ team.stats.losses }}</span><span class="stat__label">Losses</span></div>
          <div class="stat"><span class="stat__num">{{ team.stats.setsWon }}</span><span class="stat__label">Sets Won</span></div>
          <div class="stat"><span class="stat__num">{{ team.stats.matchesPlayed }}</span><span class="stat__label">Played</span></div>
        </div>

        <div class="team-card__winrate" v-if="team.stats">
          <div class="winrate-bar__header">
            <span>Win Rate</span>
            <span>{{ winRate(team.stats.wins, team.stats.matchesPlayed) }}%</span>
          </div>
          <div class="winrate-bar">
            <div class="winrate-bar__fill" :style="{ width: winRate(team.stats.wins, team.stats.matchesPlayed) + '%' }" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { mockTeams } from '@/services/mockData'

const teams = mockTeams

function winRate(wins: number, played: number) {
  if (!played) return 0
  return Math.round((wins / played) * 100)
}

const plusIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
</script>

<style scoped>
.teams-view { animation: fadeIn 0.3s ease; }
.teams-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-5); }
.team-card { background: var(--color-white); border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: var(--space-5); box-shadow: var(--shadow-sm); transition: all var(--transition-fast); }
.team-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-2px); }
.team-card__header { display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4); }
.team-card__avatar { width: 48px; height: 48px; background: var(--gradient-navy); color: white; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-sm); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.team-card__name { font-size: var(--font-size-base); font-weight: var(--font-weight-bold); color: var(--color-text); }
.team-card__location { font-size: var(--font-size-xs); color: var(--color-muted); margin-top: 1px; }
.team-card__rank { margin-left: auto; }
.rank-num { font-size: var(--font-size-xl); font-weight: var(--font-weight-extrabold); color: var(--color-coral); }
.team-card__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-2); margin-bottom: var(--space-4); }
.stat { text-align: center; }
.stat__num { display: block; font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-text); }
.stat__label { font-size: var(--font-size-xs); color: var(--color-muted); }
.team-card__winrate {}
.winrate-bar__header { display: flex; justify-content: space-between; font-size: var(--font-size-xs); color: var(--color-muted); margin-bottom: var(--space-1); }
.winrate-bar { height: 6px; background: var(--color-border); border-radius: var(--radius-full); overflow: hidden; }
.winrate-bar__fill { height: 100%; background: var(--gradient-coral); border-radius: var(--radius-full); transition: width 0.6s ease; }
</style>
