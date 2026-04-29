<template>
  <div class="rankings-view">
    <PageHeader title="Rankings" subtitle="Current standings and team rankings" />

    <!-- Podium -->
    <div class="podium">
      <div v-if="rankings[1]" class="podium__spot podium__spot--2">
        <div class="podium__avatar">{{ rankings[1].team.shortName ?? rankings[1].team.name.slice(0,2) }}</div>
        <div class="podium__name">{{ rankings[1].team.name }}</div>
        <div class="podium__block podium__block--2">2</div>
      </div>
      <div v-if="rankings[0]" class="podium__spot podium__spot--1">
        <div class="podium__crown">🏆</div>
        <div class="podium__avatar podium__avatar--1">{{ rankings[0].team.shortName ?? rankings[0].team.name.slice(0,2) }}</div>
        <div class="podium__name">{{ rankings[0].team.name }}</div>
        <div class="podium__block podium__block--1">1</div>
      </div>
      <div v-if="rankings[2]" class="podium__spot podium__spot--3">
        <div class="podium__avatar">{{ rankings[2].team.shortName ?? rankings[2].team.name.slice(0,2) }}</div>
        <div class="podium__name">{{ rankings[2].team.name }}</div>
        <div class="podium__block podium__block--3">3</div>
      </div>
    </div>

    <BaseCard :no-padding="true">
      <table class="rank-table">
        <thead>
          <tr>
            <th class="rt__th">Pos</th>
            <th class="rt__th">Team</th>
            <th class="rt__th rt__th--center">W</th>
            <th class="rt__th rt__th--center">L</th>
            <th class="rt__th rt__th--center">Sets W</th>
            <th class="rt__th rt__th--center">Sets L</th>
            <th class="rt__th rt__th--center">Ratio</th>
            <th class="rt__th rt__th--center">Pts</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="entry in rankings" :key="entry.team.id" class="rt__row" :class="{ 'rt__row--top3': entry.position <= 3 }">
            <td class="rt__td">
              <span class="pos-badge" :class="`pos-badge--${entry.position}`">{{ entry.position }}</span>
            </td>
            <td class="rt__td">
              <div class="rt__team">
                <div class="rt__avatar">{{ entry.team.shortName ?? entry.team.name.slice(0,2) }}</div>
                <div>
                  <div class="rt__name">{{ entry.team.name }}</div>
                  <div class="rt__loc">{{ entry.team.city }}, {{ entry.team.state }}</div>
                </div>
              </div>
            </td>
            <td class="rt__td rt__td--center rt__td--bold">{{ entry.wins }}</td>
            <td class="rt__td rt__td--center rt__td--muted">{{ entry.losses }}</td>
            <td class="rt__td rt__td--center">{{ entry.setsWon }}</td>
            <td class="rt__td rt__td--center rt__td--muted">{{ entry.setsLost }}</td>
            <td class="rt__td rt__td--center">{{ entry.setRatio }}</td>
            <td class="rt__td rt__td--center">
              <span class="pts-badge">{{ entry.points }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </BaseCard>
  </div>
</template>

<script setup lang="ts">
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { mockRankings } from '@/services/mockData'

const rankings = mockRankings
</script>

<style scoped>
.rankings-view { animation: fadeIn 0.3s ease; }

.podium { display: flex; align-items: flex-end; justify-content: center; gap: var(--space-4); margin-bottom: var(--space-8); }
.podium__spot { display: flex; flex-direction: column; align-items: center; gap: var(--space-2); }
.podium__crown { font-size: var(--font-size-2xl); }
.podium__avatar { width: 52px; height: 52px; background: var(--gradient-navy); color: white; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-sm); font-weight: var(--font-weight-bold); }
.podium__avatar--1 { width: 60px; height: 60px; background: var(--gradient-coral); box-shadow: 0 4px 20px rgba(249,87,56,0.4); }
.podium__name { font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); color: var(--color-text); text-align: center; max-width: 80px; }
.podium__block { width: 80px; display: flex; align-items: center; justify-content: center; font-size: var(--font-size-xl); font-weight: var(--font-weight-extrabold); color: white; border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
.podium__block--1 { height: 80px; background: var(--gradient-coral); }
.podium__block--2 { height: 60px; background: var(--gradient-navy); }
.podium__block--3 { height: 44px; background: linear-gradient(135deg, #EE964B, #F4D35E); }

.rank-table { width: 100%; border-collapse: collapse; font-size: var(--font-size-sm); }
.rt__th { padding: var(--space-3) var(--space-4); text-align: left; font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid var(--color-border); }
.rt__th--center { text-align: center; }
.rt__row { border-bottom: 1px solid var(--color-border); transition: background var(--transition-fast); }
.rt__row:last-child { border-bottom: none; }
.rt__row:hover { background: var(--color-background); }
.rt__row--top3 { background: rgba(244,211,94,0.04); }
.rt__td { padding: var(--space-4); vertical-align: middle; }
.rt__td--center { text-align: center; }
.rt__td--bold { font-weight: var(--font-weight-bold); color: var(--color-text); }
.rt__td--muted { color: var(--color-muted); }

.pos-badge { width: 28px; height: 28px; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-sm); font-weight: var(--font-weight-bold); }
.pos-badge--1 { background: var(--color-yellow); color: var(--color-navy); }
.pos-badge--2 { background: var(--color-border); color: var(--color-text); }
.pos-badge--3 { background: rgba(238,150,75,0.2); color: var(--color-orange); }
.pos-badge--4, .pos-badge--5, .pos-badge--6 { background: var(--color-background); color: var(--color-muted); }

.rt__team { display: flex; align-items: center; gap: var(--space-3); }
.rt__avatar { width: 36px; height: 36px; background: rgba(13,59,102,0.1); color: var(--color-navy); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.rt__name { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.rt__loc { font-size: var(--font-size-xs); color: var(--color-muted); }

.pts-badge { padding: 2px 10px; background: rgba(249,87,56,0.1); color: var(--color-coral); border-radius: var(--radius-full); font-weight: var(--font-weight-bold); }
</style>
