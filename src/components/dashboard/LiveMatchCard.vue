<template>
  <div class="live-match-card">
    <div class="live-match-card__bg" />
    <div class="live-match-card__content">
      <div class="live-match-card__top">
        <div class="live-match-card__meta">
          <span class="live-badge">
            <span class="live-badge__dot" />
            LIVE
          </span>
          <span class="live-match-card__phase">{{ match.phase }} · {{ match.court }}</span>
        </div>
        <router-link to="/live" class="live-match-card__link">
          Open Scorekeeper →
        </router-link>
      </div>

      <div class="live-match-card__score-row">
        <div class="live-match-card__team">
          <div class="live-match-card__team-avatar">{{ match.teamA.shortName || match.teamA.name.slice(0,2) }}</div>
          <span class="live-match-card__team-name">{{ match.teamA.name }}</span>
          <span class="live-match-card__team-loc">{{ match.teamA.city }}, {{ match.teamA.state }}</span>
        </div>

        <div class="live-match-card__scores">
          <div class="live-match-card__set-scores">
            <span
              v-for="set in match.score?.sets.filter(s => s.finished)"
              :key="set.setNumber"
              class="live-match-card__set-chip"
              :class="{ 'live-match-card__set-chip--win-a': set.winner === 'A', 'live-match-card__set-chip--win-b': set.winner === 'B' }"
            >
              {{ set.teamAScore }}-{{ set.teamBScore }}
            </span>
          </div>
          <div class="live-match-card__main-score">
            <span class="live-match-card__score-num">{{ currentSetScore.a }}</span>
            <span class="live-match-card__score-sep">:</span>
            <span class="live-match-card__score-num">{{ currentSetScore.b }}</span>
          </div>
          <div class="live-match-card__set-label">Set {{ match.score?.currentSet }}</div>
        </div>

        <div class="live-match-card__team live-match-card__team--right">
          <div class="live-match-card__team-avatar live-match-card__team-avatar--b">{{ match.teamB.shortName || match.teamB.name.slice(0,2) }}</div>
          <span class="live-match-card__team-name">{{ match.teamB.name }}</span>
          <span class="live-match-card__team-loc">{{ match.teamB.city }}, {{ match.teamB.state }}</span>
        </div>
      </div>

      <div class="live-match-card__sets-won">
        <span class="live-match-card__sets-badge">
          Sets: {{ match.score?.teamASets }} – {{ match.score?.teamBSets }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Match } from '@/types'

const props = defineProps<{ match: Match }>()

const currentSetScore = computed(() => {
  const currentSet = props.match.score?.sets.find(s => !s.finished)
  return { a: currentSet?.teamAScore ?? 0, b: currentSet?.teamBScore ?? 0 }
})
</script>

<style scoped>
.live-match-card {
  position: relative;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
}

.live-match-card__bg {
  position: absolute;
  inset: 0;
  background: var(--gradient-hero);
  z-index: 0;
}

.live-match-card__bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 40% at 50% 100%, rgba(249,87,56,0.25) 0%, transparent 70%),
    url("data:image/svg+xml,%3Csvg width='100' height='60' viewBox='0 0 100 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='50' cy='30' rx='45' ry='25' fill='none' stroke='rgba(255,255,255,0.05)' stroke-width='1'/%3E%3Cline x1='50' y1='5' x2='50' y2='55' stroke='rgba(255,255,255,0.04)' stroke-width='1'/%3E%3C/svg%3E") center/cover;
}

.live-match-card__content {
  position: relative;
  z-index: 1;
  padding: var(--space-6) var(--space-8);
  color: white;
}

.live-match-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-6);
}

.live-match-card__meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.live-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--color-coral);
  color: white;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  letter-spacing: 1px;
  animation: livePulse 2s infinite;
}

.live-badge__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: white;
  animation: pulse 1.5s ease-in-out infinite;
}

.live-match-card__phase {
  font-size: var(--font-size-sm);
  color: rgba(255,255,255,0.7);
}

.live-match-card__link {
  font-size: var(--font-size-sm);
  color: var(--color-yellow);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transition: color var(--transition-fast);
}
.live-match-card__link:hover { color: white; }

.live-match-card__score-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--space-6);
  margin-bottom: var(--space-4);
}

.live-match-card__team {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}
.live-match-card__team--right { align-items: flex-end; text-align: right; }

.live-match-card__team-avatar {
  width: 48px;
  height: 48px;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(8px);
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: white;
}
.live-match-card__team-avatar--b {
  background: rgba(238,150,75,0.3);
  border-color: var(--color-orange);
}

.live-match-card__team-name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: white;
}
.live-match-card__team-loc {
  font-size: var(--font-size-xs);
  color: rgba(255,255,255,0.55);
}

.live-match-card__scores {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.live-match-card__set-scores {
  display: flex;
  gap: var(--space-1);
}

.live-match-card__set-chip {
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  background: rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.6);
}
.live-match-card__set-chip--win-a { background: rgba(244,211,94,0.2); color: var(--color-yellow); }
.live-match-card__set-chip--win-b { background: rgba(238,150,75,0.2); color: var(--color-orange); }

.live-match-card__main-score {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.live-match-card__score-num {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-extrabold);
  color: white;
  line-height: 1;
  min-width: 56px;
  text-align: center;
}
.live-match-card__score-sep {
  font-size: var(--font-size-3xl);
  color: rgba(255,255,255,0.4);
  font-weight: var(--font-weight-bold);
}

.live-match-card__set-label {
  font-size: var(--font-size-xs);
  color: rgba(255,255,255,0.5);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.5px;
}

.live-match-card__sets-won {
  display: flex;
  justify-content: center;
}
.live-match-card__sets-badge {
  background: rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.7);
  padding: 4px 14px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
}

@media (max-width: 480px) {
  .live-match-card__content { padding: var(--space-5); }
  .live-match-card__score-num { font-size: var(--font-size-4xl); }
  .live-match-card__score-row { gap: var(--space-3); }
}
</style>
