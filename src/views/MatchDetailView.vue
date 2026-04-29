<template>
  <div class="match-detail">
    <PageHeader :title="matchTitle" subtitle="Match details and live score">
      <template #back>
        <router-link to="/matches" class="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          Back to Matches
        </router-link>
      </template>
      <template #actions>
        <StatusBadge :status="match?.status ?? 'not_started'" :label="statusLabel" :dot="match?.status === 'live'" />
        <router-link v-if="match?.status === 'live'" to="/live">
          <BaseButton variant="coral" size="sm">Open Scorekeeper</BaseButton>
        </router-link>
      </template>
    </PageHeader>

    <div v-if="match" class="match-detail__layout">
      <!-- Score card -->
      <div class="score-card">
        <div class="score-card__bg" />
        <div class="score-card__content">
          <div v-if="match.status === 'live'" class="score-card__live-badge">
            <span class="live-dot" />LIVE · Set {{ match.score?.currentSet }}
          </div>
          <div v-else class="score-card__phase">{{ match.phase }} · {{ match.round }}</div>

          <div class="score-card__teams">
            <div class="score-card__team score-card__team--a">
              <div class="score-card__avatar">{{ match.teamA.shortName ?? match.teamA.name.slice(0,2) }}</div>
              <div class="score-card__team-name">{{ match.teamA.name }}</div>
              <div class="score-card__team-loc">{{ match.teamA.city }}, {{ match.teamA.state }}</div>
            </div>

            <div class="score-card__center">
              <div v-if="match.score" class="score-card__main-score">
                <span class="score-card__num">{{ match.score.teamASets }}</span>
                <span class="score-card__sep">–</span>
                <span class="score-card__num">{{ match.score.teamBSets }}</span>
              </div>
              <div v-else class="score-card__vs">VS</div>
              <div class="score-card__time">{{ formatDateTime(match.scheduledAt) }}</div>
            </div>

            <div class="score-card__team score-card__team--b">
              <div class="score-card__avatar score-card__avatar--b">{{ match.teamB.shortName ?? match.teamB.name.slice(0,2) }}</div>
              <div class="score-card__team-name">{{ match.teamB.name }}</div>
              <div class="score-card__team-loc">{{ match.teamB.city }}, {{ match.teamB.state }}</div>
            </div>
          </div>

          <!-- Set history -->
          <div v-if="matchSets.length" class="score-card__sets">
            <div v-for="set in matchSets" :key="set.setNumber" class="set-chip" :class="{ 'set-chip--current': !set.finished }">
              <span class="set-chip__label">S{{ set.setNumber }}</span>
              <span class="set-chip__score">{{ set.teamAScore }}-{{ set.teamBScore }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="match-detail__info-grid">
        <BaseCard title="Match Info">
          <div class="info-list">
            <div class="info-row"><span class="info-row__label">Phase</span><span class="info-row__value">{{ match.phase }}</span></div>
            <div class="info-row"><span class="info-row__label">Round</span><span class="info-row__value">{{ match.round }}</span></div>
            <div class="info-row"><span class="info-row__label">Court</span><span class="info-row__value">{{ match.court || '–' }}</span></div>
            <div class="info-row"><span class="info-row__label">Scheduled</span><span class="info-row__value">{{ formatDateTime(match.scheduledAt) }}</span></div>
            <div v-if="match.startedAt" class="info-row"><span class="info-row__label">Started</span><span class="info-row__value">{{ formatDateTime(match.startedAt) }}</span></div>
            <div v-if="match.finishedAt" class="info-row"><span class="info-row__label">Finished</span><span class="info-row__value">{{ formatDateTime(match.finishedAt) }}</span></div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { mockMatches } from '@/services/mockData'

const route = useRoute()
const match = computed(() => mockMatches.find(m => m.id === route.params.id))
const matchSets = computed(() => {
  const s = match.value?.score
  if (!s) return []
  return s.sets.filter(st => st.finished || st.setNumber === s.currentSet)
})
const matchTitle = computed(() => match.value ? `${match.value.teamA.name} vs ${match.value.teamB.name}` : 'Match')
const statusLabel = computed(() => {
  const m: Record<string, string> = { live: 'Live', not_started: 'Upcoming', finished: 'Finished', canceled: 'Canceled' }
  return m[match.value?.status ?? ''] ?? 'Unknown'
})

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.match-detail { animation: fadeIn 0.3s ease; }
.back-link { display: inline-flex; align-items: center; gap: var(--space-1); font-size: var(--font-size-sm); color: var(--color-muted); transition: color var(--transition-fast); }
.back-link:hover { color: var(--color-coral); }
.match-detail__layout { display: flex; flex-direction: column; gap: var(--space-6); }

.score-card { position: relative; border-radius: var(--radius-2xl); overflow: hidden; box-shadow: var(--shadow-xl); }
.score-card__bg { position: absolute; inset: 0; background: var(--gradient-hero); }
.score-card__content { position: relative; z-index: 1; padding: var(--space-8); color: white; }

.score-card__live-badge { display: inline-flex; align-items: center; gap: 6px; background: var(--color-coral); padding: 4px 12px; border-radius: var(--radius-full); font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); letter-spacing: 1px; margin-bottom: var(--space-6); animation: livePulse 2s infinite; }
.live-dot { width: 6px; height: 6px; border-radius: 50%; background: white; animation: pulse 1.5s ease-in-out infinite; }
.score-card__phase { font-size: var(--font-size-sm); color: rgba(255,255,255,0.6); margin-bottom: var(--space-6); }

.score-card__teams { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: var(--space-6); }

.score-card__team { display: flex; flex-direction: column; gap: var(--space-2); }
.score-card__team--b { align-items: flex-end; text-align: right; }

.score-card__avatar { width: 56px; height: 56px; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-base); font-weight: var(--font-weight-bold); background: rgba(255,255,255,0.15); color: white; border: 2px solid rgba(255,255,255,0.3); }
.score-card__avatar--b { background: rgba(238,150,75,0.3); border-color: var(--color-orange); }
.score-card__team-name { font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); color: white; }
.score-card__team-loc { font-size: var(--font-size-xs); color: rgba(255,255,255,0.55); }

.score-card__center { display: flex; flex-direction: column; align-items: center; gap: var(--space-2); }
.score-card__main-score { display: flex; align-items: center; gap: var(--space-2); }
.score-card__num { font-size: var(--font-size-5xl); font-weight: var(--font-weight-extrabold); color: white; min-width: 60px; text-align: center; }
.score-card__sep { font-size: var(--font-size-3xl); color: rgba(255,255,255,0.3); }
.score-card__vs { font-size: var(--font-size-3xl); font-weight: var(--font-weight-bold); color: rgba(255,255,255,0.5); }
.score-card__time { font-size: var(--font-size-sm); color: rgba(255,255,255,0.5); }

.score-card__sets { display: flex; justify-content: center; gap: var(--space-2); margin-top: var(--space-5); }
.set-chip { display: flex; flex-direction: column; align-items: center; padding: 4px 12px; border-radius: var(--radius-lg); background: rgba(255,255,255,0.1); }
.set-chip--current { background: rgba(249,87,56,0.3); border: 1px solid rgba(249,87,56,0.5); }
.set-chip__label { font-size: 10px; font-weight: var(--font-weight-bold); color: rgba(255,255,255,0.5); }
.set-chip__score { font-size: var(--font-size-base); font-weight: var(--font-weight-bold); color: white; }

.match-detail__info-grid { display: grid; grid-template-columns: 1fr; max-width: 500px; }
.info-list { display: flex; flex-direction: column; gap: var(--space-1); }
.info-row { display: flex; justify-content: space-between; padding: var(--space-3) 0; border-bottom: 1px solid var(--color-border); }
.info-row:last-child { border-bottom: none; }
.info-row__label { font-size: var(--font-size-sm); color: var(--color-muted); }
.info-row__value { font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); color: var(--color-text); }
</style>
