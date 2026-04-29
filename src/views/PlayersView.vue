<template>
  <div class="players-view">
    <PageHeader title="Players" subtitle="All registered players">
      <template #actions>
        <BaseButton variant="coral" size="sm" :icon="plusIcon">Add Player</BaseButton>
      </template>
    </PageHeader>

    <BaseCard :no-padding="true">
      <table class="players-table">
        <thead>
          <tr>
            <th class="pt__th">#</th>
            <th class="pt__th">Player</th>
            <th class="pt__th">Number</th>
            <th class="pt__th">Position</th>
            <th class="pt__th">Nationality</th>
            <th class="pt__th">Team</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(player, idx) in players" :key="player.id" class="pt__row">
            <td class="pt__td pt__td--muted">{{ idx + 1 }}</td>
            <td class="pt__td">
              <div class="player-cell">
                <div class="player-avatar">{{ player.name.split(' ').map(n => n[0]).join('').slice(0,2) }}</div>
                <span class="player-name">{{ player.name }}</span>
              </div>
            </td>
            <td class="pt__td pt__td--center">{{ player.number ?? '–' }}</td>
            <td class="pt__td">{{ player.position ?? '–' }}</td>
            <td class="pt__td">🇧🇷 {{ player.nationality }}</td>
            <td class="pt__td">
              <span v-if="getTeam(player.teamId)" class="team-ref">{{ getTeam(player.teamId)?.name }}</span>
              <span v-else class="pt__td--muted">–</span>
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
import BaseButton from '@/components/ui/BaseButton.vue'
import { mockPlayers, mockTeams } from '@/services/mockData'

const players = mockPlayers

function getTeam(teamId?: string) {
  return mockTeams.find(t => t.id === teamId)
}

const plusIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
</script>

<style scoped>
.players-view { animation: fadeIn 0.3s ease; }
.players-table { width: 100%; border-collapse: collapse; font-size: var(--font-size-sm); }
.pt__th { padding: var(--space-3) var(--space-5); text-align: left; font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid var(--color-border); white-space: nowrap; }
.pt__row { border-bottom: 1px solid var(--color-border); transition: background var(--transition-fast); }
.pt__row:last-child { border-bottom: none; }
.pt__row:hover { background: var(--color-background); }
.pt__td { padding: var(--space-4) var(--space-5); vertical-align: middle; }
.pt__td--muted { color: var(--color-muted); }
.pt__td--center { text-align: center; }
.player-cell { display: flex; align-items: center; gap: var(--space-3); }
.player-avatar { width: 36px; height: 36px; background: rgba(13,59,102,0.1); color: var(--color-navy); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.player-name { font-weight: var(--font-weight-semibold); color: var(--color-text); }
.team-ref { padding: 2px 8px; background: rgba(13,59,102,0.08); color: var(--color-navy); border-radius: var(--radius-full); font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); }
</style>
