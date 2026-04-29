<template>
  <div class="live-view">
    <PageHeader
      title="Live Scorekeeper"
      subtitle="Track and manage live match scores in real time"
    >
      <template #actions>
        <BaseButton variant="secondary" size="sm" :icon="matchIcon">
          Select Match
        </BaseButton>
      </template>
    </PageHeader>

    <div class="live-view__layout">
      <div class="live-view__main">
        <Scorekeeper
          :initial-team-a="selectedMatch?.teamA.name || 'Team A'"
          :initial-team-b="selectedMatch?.teamB.name || 'Team B'"
          @score-update="onScoreUpdate"
          @match-finished="onMatchFinished"
        />
      </div>

      <div class="live-view__side">
        <!-- Active live matches -->
        <BaseCard title="Live Matches" subtitle="Select a match to score">
          <div class="live-matches-list">
            <div
              v-for="match in liveMatches"
              :key="match.id"
              class="live-match-item"
              :class="{ 'live-match-item--selected': selectedMatch?.id === match.id }"
              @click="selectMatch(match)"
            >
              <div class="live-match-item__header">
                <StatusBadge status="live" label="Live" :dot="true" />
                <span class="live-match-item__court">{{ match.court }}</span>
              </div>
              <div class="live-match-item__teams">
                <span class="live-match-item__team">{{ match.teamA.name }}</span>
                <span class="live-match-item__score" v-if="match.score">
                  {{ match.score.teamASets }} – {{ match.score.teamBSets }}
                </span>
                <span class="live-match-item__team">{{ match.teamB.name }}</span>
              </div>
              <div class="live-match-item__phase">{{ match.phase }} · {{ match.round }}</div>
            </div>
            <EmptyState
              v-if="liveMatches.length === 0"
              title="No live matches"
              description="Start scoring a match using the scorekeeper."
            />
          </div>
        </BaseCard>

        <!-- Rules reference -->
        <BaseCard title="Volleyball Rules">
          <div class="rules-list">
            <div v-for="rule in rules" :key="rule.set" class="rule-item">
              <div class="rule-item__set">{{ rule.set }}</div>
              <div class="rule-item__desc">{{ rule.desc }}</div>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Scorekeeper from '@/components/scorekeeper/Scorekeeper.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { mockMatches } from '@/services/mockData'
import type { Match } from '@/types'

const liveMatches = computed(() => mockMatches.filter(m => m.status === 'live'))
const selectedMatch = ref<Match | null>(liveMatches.value[0] ?? null)

function selectMatch(match: Match) {
  selectedMatch.value = match
}

function onScoreUpdate(e: { teamA: number; teamB: number; set: number }) {
  console.log('Score update:', e)
}

function onMatchFinished(e: { winner: string }) {
  console.log('Match finished:', e)
}

const matchIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`

const rules = [
  { set: 'Sets 1–4', desc: 'First to 25 points, must win by 2' },
  { set: 'Set 5 (Tie-break)', desc: 'First to 15 points, must win by 2' },
  { set: 'Match win', desc: 'Best of 5 sets (first to 3 sets)' },
  { set: 'Service', desc: 'Teams alternate service after every rally' },
]
</script>

<style scoped>
.live-view { animation: fadeIn 0.3s ease; }

.live-view__layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--space-6);
  align-items: start;
}

.live-view__main {}
.live-view__side { display: flex; flex-direction: column; gap: var(--space-5); }

.live-matches-list { display: flex; flex-direction: column; gap: var(--space-3); }

.live-match-item {
  padding: var(--space-3) var(--space-4);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.live-match-item:hover { border-color: var(--color-coral); background: rgba(249,87,56,0.03); }
.live-match-item--selected { border-color: var(--color-coral); background: rgba(249,87,56,0.06); }

.live-match-item__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2);
}
.live-match-item__court {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}

.live-match-item__teams {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-1);
}
.live-match-item__team {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  flex: 1;
}
.live-match-item__teams .live-match-item__team:last-child { text-align: right; }
.live-match-item__score {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-extrabold);
  color: var(--color-coral);
  white-space: nowrap;
}
.live-match-item__phase {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}

.rules-list { display: flex; flex-direction: column; gap: var(--space-3); }
.rule-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-3);
  background: var(--color-background);
  border-radius: var(--radius-md);
}
.rule-item__set {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: var(--color-navy);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.rule-item__desc {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
}

@media (max-width: 1024px) {
  .live-view__layout { grid-template-columns: 1fr; }
  .live-view__side { display: grid; grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .live-view__side { grid-template-columns: 1fr; }
}
</style>
