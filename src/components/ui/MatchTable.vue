<template>
  <div class="match-table">
    <table class="match-table__table">
      <thead>
        <tr>
          <th class="match-table__th">Teams</th>
          <th class="match-table__th match-table__th--center">Score</th>
          <th class="match-table__th">Phase</th>
          <th class="match-table__th">Court</th>
          <th class="match-table__th">Time</th>
          <th class="match-table__th match-table__th--center">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="match in matches"
          :key="match.id"
          class="match-table__row"
          :class="{ 'match-table__row--live': match.status === 'live' }"
          @click="$emit('select', match)"
        >
          <td class="match-table__td">
            <div class="match-table__teams">
              <div class="match-table__team-row">
                <span class="match-table__team-dot match-table__team-dot--a"></span>
                <span class="match-table__team-name">{{ match.teamA.name }}</span>
              </div>
              <div class="match-table__team-row">
                <span class="match-table__team-dot match-table__team-dot--b"></span>
                <span class="match-table__team-name">{{ match.teamB.name }}</span>
              </div>
            </div>
          </td>
          <td class="match-table__td match-table__td--center">
            <div v-if="match.score" class="match-table__score">
              <span class="match-table__score-num" :class="{ 'match-table__score-num--lead': (match.score.teamASets > match.score.teamBSets) }">
                {{ match.score.teamASets }}
              </span>
              <span class="match-table__score-sep">–</span>
              <span class="match-table__score-num" :class="{ 'match-table__score-num--lead': (match.score.teamBSets > match.score.teamASets) }">
                {{ match.score.teamBSets }}
              </span>
            </div>
            <span v-else class="match-table__score-empty">vs</span>
          </td>
          <td class="match-table__td">
            <span class="match-table__phase">{{ match.phase }}</span>
            <span class="match-table__round"> · {{ match.round }}</span>
          </td>
          <td class="match-table__td match-table__td--muted">{{ match.court || '–' }}</td>
          <td class="match-table__td match-table__td--muted">{{ formatTime(match.scheduledAt) }}</td>
          <td class="match-table__td match-table__td--center">
            <StatusBadge :status="match.status" :dot="match.status === 'live'" :label="statusLabel(match.status)" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { Match } from '@/types'
import StatusBadge from './StatusBadge.vue'

defineProps<{ matches: Match[] }>()
defineEmits<{ select: [match: Match] }>()

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

function statusLabel(status: Match['status']) {
  const map: Record<string, string> = {
    live: 'Live',
    not_started: 'Upcoming',
    finished: 'Finished',
    canceled: 'Canceled',
  }
  return map[status] ?? status
}
</script>

<style scoped>
.match-table { overflow-x: auto; }

.match-table__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-sm);
}

.match-table__th {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid var(--color-border);
  white-space: nowrap;
}
.match-table__th--center { text-align: center; }

.match-table__row {
  border-bottom: 1px solid var(--color-border);
  transition: background var(--transition-fast);
  cursor: pointer;
}
.match-table__row:last-child { border-bottom: none; }
.match-table__row:hover { background: var(--color-background); }
.match-table__row--live { background: rgba(249,87,56,0.03); }
.match-table__row--live:hover { background: rgba(249,87,56,0.06); }

.match-table__td {
  padding: var(--space-4);
  vertical-align: middle;
}
.match-table__td--center { text-align: center; }
.match-table__td--muted { color: var(--color-muted); }

.match-table__teams { display: flex; flex-direction: column; gap: 4px; }

.match-table__team-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.match-table__team-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.match-table__team-dot--a { background: var(--color-navy); }
.match-table__team-dot--b { background: var(--color-orange); }

.match-table__team-name {
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
}

.match-table__score {
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: center;
}
.match-table__score-num {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-muted);
  min-width: 18px;
  text-align: center;
}
.match-table__score-num--lead { color: var(--color-text); }
.match-table__score-sep { color: var(--color-border); font-weight: var(--font-weight-bold); }

.match-table__score-empty {
  color: var(--color-muted);
  font-weight: var(--font-weight-medium);
}

.match-table__phase { font-weight: var(--font-weight-medium); color: var(--color-text); }
.match-table__round { color: var(--color-muted); font-size: var(--font-size-xs); }
</style>
