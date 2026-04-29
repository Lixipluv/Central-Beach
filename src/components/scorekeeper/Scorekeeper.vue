<template>
  <div class="scorekeeper">
    <!-- Header band -->
    <div class="scorekeeper__header">
      <div class="scorekeeper__header-bg" />
      <div class="scorekeeper__header-content">
        <div class="scorekeeper__logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" fill="#F95738" stroke="white" stroke-width="1.5"/>
            <path d="M8 16 Q16 8 24 16 Q16 24 8 16Z" fill="white" opacity="0.95"/>
            <circle cx="16" cy="16" r="3" fill="#F95738"/>
          </svg>
        </div>
        <div>
          <h2 class="scorekeeper__title">Central Beach Scorekeeper</h2>
          <p class="scorekeeper__subtitle">Use the controls below to update the live score</p>
        </div>
        <div class="scorekeeper__status-indicator">
          <span v-if="matchState === 'live'" class="sk-live-badge">
            <span class="sk-live-dot" />LIVE
          </span>
          <span v-else-if="matchState === 'finished'" class="sk-finished-badge">FINISHED</span>
          <span v-else class="sk-ready-badge">READY</span>
        </div>
      </div>
    </div>

    <!-- Team name edit -->
    <div class="scorekeeper__teams-config">
      <div class="scorekeeper__team-input team-input--a">
        <span class="team-input__label">Team A</span>
        <input
          v-if="editingTeams"
          v-model="teamAName"
          class="team-input__field"
          placeholder="Team A name"
          maxlength="30"
        />
        <span v-else class="team-input__display">{{ teamAName }}</span>
      </div>
      <button class="scorekeeper__edit-btn" @click="editingTeams = !editingTeams" :title="editingTeams ? 'Save team names' : 'Edit team names'">
        <svg v-if="!editingTeams" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </button>
      <div class="scorekeeper__team-input team-input--b">
        <span class="team-input__label">Team B</span>
        <input
          v-if="editingTeams"
          v-model="teamBName"
          class="team-input__field team-input__field--b"
          placeholder="Team B name"
          maxlength="30"
        />
        <span v-else class="team-input__display team-input__display--b">{{ teamBName }}</span>
      </div>
    </div>

    <!-- Main score display -->
    <div class="scorekeeper__score-display">
      <div class="scorekeeper__team-block team-block--a">
        <div class="team-block__avatar" :class="{ 'team-block__avatar--lead': isLeadingA }">
          {{ teamAName.slice(0,2).toUpperCase() }}
        </div>
        <div class="team-block__name">{{ teamAName }}</div>
        <div class="team-block__sets">{{ totalSetsA }} sets won</div>
      </div>

      <div class="scorekeeper__center">
        <div class="scorekeeper__set-scores">
          <div
            v-for="set in completedSets"
            :key="set.setNumber"
            class="set-result"
            :class="{ 'set-result--win-a': set.winner === 'A', 'set-result--win-b': set.winner === 'B' }"
          >
            <span class="set-result__label">S{{ set.setNumber }}</span>
            <span class="set-result__score">{{ set.teamAScore }}<span class="set-result__sep">–</span>{{ set.teamBScore }}</span>
          </div>
        </div>

        <div class="scorekeeper__main-score">
          <div class="scorekeeper__score-num scorekeeper__score-num--a" :class="{ 'scorekeeper__score-num--winning': isLeadingA }">
            <span v-if="editMode">
              <input v-model.number="editScoreA" class="score-input" type="number" min="0" max="30" />
            </span>
            <span v-else>{{ currentScoreA }}</span>
          </div>
          <div class="scorekeeper__score-divider">
            <div class="scorekeeper__vs">:</div>
            <div class="scorekeeper__set-indicator">Set {{ currentSet }}</div>
          </div>
          <div class="scorekeeper__score-num scorekeeper__score-num--b" :class="{ 'scorekeeper__score-num--winning': isLeadingB }">
            <span v-if="editMode">
              <input v-model.number="editScoreB" class="score-input" type="number" min="0" max="30" />
            </span>
            <span v-else>{{ currentScoreB }}</span>
          </div>
        </div>

        <div class="scorekeeper__set-target">
          First to {{ setTarget }} pts (win by 2)
        </div>

        <!-- Winner banner -->
        <transition name="fade">
          <div v-if="matchWinner" class="scorekeeper__winner-banner">
            <span class="scorekeeper__winner-icon">🏆</span>
            <span class="scorekeeper__winner-text">{{ matchWinner }} wins the match!</span>
          </div>
        </transition>
      </div>

      <div class="scorekeeper__team-block team-block--b">
        <div class="team-block__avatar team-block__avatar--b" :class="{ 'team-block__avatar--lead': isLeadingB }">
          {{ teamBName.slice(0,2).toUpperCase() }}
        </div>
        <div class="team-block__name">{{ teamBName }}</div>
        <div class="team-block__sets">{{ totalSetsB }} sets won</div>
      </div>
    </div>

    <!-- Set selector -->
    <div class="scorekeeper__set-selector">
      <button
        v-for="n in 5"
        :key="n"
        class="set-btn"
        :class="{
          'set-btn--active': currentSet === n,
          'set-btn--done': isSetDone(n),
          'set-btn--disabled': !canSelectSet(n)
        }"
        @click="canSelectSet(n) && selectSet(n)"
        :title="`Set ${n}`"
      >
        <span>S{{ n }}</span>
        <span v-if="isSetDone(n)" class="set-btn__check">✓</span>
      </button>
    </div>

    <!-- Controls -->
    <div class="scorekeeper__controls" v-if="!matchWinner">
      <div class="scorekeeper__point-btns">
        <button
          class="point-btn point-btn--a"
          @click="addPoint('A')"
          :disabled="matchState === 'finished'"
        >
          <span class="point-btn__plus">+1</span>
          <span class="point-btn__team">{{ teamAName }}</span>
        </button>
        <button
          class="point-btn point-btn--b"
          @click="addPoint('B')"
          :disabled="matchState === 'finished'"
        >
          <span class="point-btn__plus">+1</span>
          <span class="point-btn__team">{{ teamBName }}</span>
        </button>
      </div>

      <div class="scorekeeper__action-row">
        <button class="action-btn action-btn--undo" @click="undo" :disabled="history.length === 0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
          Undo
        </button>

        <button class="action-btn action-btn--finish-set" @click="finishSet" :disabled="!canFinishSet">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          Finish Set {{ currentSet }}
        </button>

        <button class="action-btn action-btn--edit" @click="toggleEdit" :class="{ 'action-btn--edit-active': editMode }">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          {{ editMode ? 'Save' : 'Manual Edit' }}
        </button>

        <button class="action-btn action-btn--reset" @click="confirmReset">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.08"/></svg>
          Reset
        </button>
      </div>
    </div>

    <!-- Match finished actions -->
    <div v-else class="scorekeeper__finished-actions">
      <button class="action-btn action-btn--reset" @click="confirmReset">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.08"/></svg>
        New Match
      </button>
    </div>

    <!-- Set history -->
    <div v-if="allSets.length" class="scorekeeper__history">
      <h4 class="scorekeeper__history-title">Set History</h4>
      <div class="history-grid">
        <div
          v-for="set in allSets"
          :key="set.setNumber"
          class="history-set"
          :class="{ 'history-set--current': set.setNumber === currentSet && !set.finished }"
        >
          <div class="history-set__label">Set {{ set.setNumber }}</div>
          <div class="history-set__score">
            <span :class="{ 'history-set__winner': set.winner === 'A' }">{{ set.teamAScore }}</span>
            <span class="history-set__sep">–</span>
            <span :class="{ 'history-set__winner': set.winner === 'B' }">{{ set.teamBScore }}</span>
          </div>
          <div v-if="set.finished" class="history-set__result">
            <span :class="set.winner === 'A' ? 'history-set__win' : 'history-set__loss'">
              {{ set.winner === 'A' ? teamAName : teamBName }} wins
            </span>
          </div>
          <div v-else class="history-set__in-progress">In progress</div>
        </div>
      </div>
    </div>

    <!-- Reset confirm modal -->
    <transition name="fade">
      <div v-if="showResetConfirm" class="scorekeeper__modal-overlay" @click.self="showResetConfirm = false">
        <div class="scorekeeper__modal">
          <h3>Reset Match?</h3>
          <p>All scores and set history will be cleared. This cannot be undone.</p>
          <div class="scorekeeper__modal-actions">
            <button class="action-btn" @click="showResetConfirm = false">Cancel</button>
            <button class="action-btn action-btn--reset" @click="reset">Confirm Reset</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface SetScore {
  setNumber: number
  teamAScore: number
  teamBScore: number
  finished: boolean
  winner?: 'A' | 'B'
}

interface HistoryEntry {
  sets: SetScore[]
  currentSet: number
  matchState: string
}

const props = withDefaults(defineProps<{
  initialTeamA?: string
  initialTeamB?: string
}>(), {
  initialTeamA: 'Team A',
  initialTeamB: 'Team B',
})

const emit = defineEmits<{
  scoreUpdate: [{ teamA: number; teamB: number; set: number }]
  matchFinished: [{ winner: string }]
}>()

const teamAName = ref(props.initialTeamA)
const teamBName = ref(props.initialTeamB)
const editingTeams = ref(false)
const editMode = ref(false)
const editScoreA = ref(0)
const editScoreB = ref(0)
const showResetConfirm = ref(false)
const currentSet = ref(1)
const matchState = ref<'ready' | 'live' | 'finished'>('ready')
const history = ref<HistoryEntry[]>([])

function createEmptySets(): SetScore[] {
  return Array.from({ length: 5 }, (_, i) => ({
    setNumber: i + 1,
    teamAScore: 0,
    teamBScore: 0,
    finished: false,
  }))
}

const sets = ref<SetScore[]>(createEmptySets())

const currentSetData = computed(() => sets.value[currentSet.value - 1])
const currentScoreA = computed(() => currentSetData.value.teamAScore)
const currentScoreB = computed(() => currentSetData.value.teamBScore)

const setTarget = computed(() => currentSet.value === 5 ? 15 : 25)

const totalSetsA = computed(() => sets.value.filter(s => s.winner === 'A').length)
const totalSetsB = computed(() => sets.value.filter(s => s.winner === 'B').length)

const completedSets = computed(() => sets.value.filter(s => s.finished))
const allSets = computed(() => sets.value.filter(s => s.finished || s.setNumber === currentSet.value))

const isLeadingA = computed(() => currentScoreA.value > currentScoreB.value)
const isLeadingB = computed(() => currentScoreB.value > currentScoreA.value)

const matchWinner = computed(() => {
  if (totalSetsA.value >= 3) return teamAName.value
  if (totalSetsB.value >= 3) return teamBName.value
  return null
})

function checkSetWinner(set: SetScore): 'A' | 'B' | null {
  const target = set.setNumber === 5 ? 15 : 25
  const a = set.teamAScore
  const b = set.teamBScore
  if (a >= target && a - b >= 2) return 'A'
  if (b >= target && b - a >= 2) return 'B'
  return null
}

const canFinishSet = computed(() => {
  const set = currentSetData.value
  return checkSetWinner(set) !== null
})

function saveHistory() {
  history.value.push({
    sets: JSON.parse(JSON.stringify(sets.value)),
    currentSet: currentSet.value,
    matchState: matchState.value,
  })
  if (history.value.length > 200) history.value.shift()
}

function addPoint(team: 'A' | 'B') {
  if (matchState.value === 'finished') return
  saveHistory()

  const set = sets.value[currentSet.value - 1]
  if (team === 'A') set.teamAScore++
  else set.teamBScore++

  matchState.value = 'live'

  emit('scoreUpdate', { teamA: set.teamAScore, teamB: set.teamBScore, set: currentSet.value })

  const winner = checkSetWinner(set)
  if (winner) {
    // Auto-finish set if max points clearly exceeded and there's a winner
  }
}

function finishSet() {
  if (!canFinishSet.value) return
  saveHistory()

  const set = sets.value[currentSet.value - 1]
  const winner = checkSetWinner(set)
  if (!winner) return

  set.finished = true
  set.winner = winner

  if (matchWinner.value) {
    matchState.value = 'finished'
    emit('matchFinished', { winner: matchWinner.value })
    return
  }

  if (currentSet.value < 5) {
    currentSet.value++
  }
}

function undo() {
  if (history.value.length === 0) return
  const prev = history.value.pop()!
  sets.value = prev.sets
  currentSet.value = prev.currentSet
  matchState.value = prev.matchState as 'ready' | 'live' | 'finished'
}

function toggleEdit() {
  if (!editMode.value) {
    editScoreA.value = currentScoreA.value
    editScoreB.value = currentScoreB.value
    editMode.value = true
  } else {
    saveHistory()
    sets.value[currentSet.value - 1].teamAScore = editScoreA.value
    sets.value[currentSet.value - 1].teamBScore = editScoreB.value
    editMode.value = false
  }
}

function isSetDone(n: number) {
  return sets.value[n - 1].finished
}

function canSelectSet(n: number) {
  if (n === 1) return true
  return sets.value[n - 2].finished || n === currentSet.value
}

function selectSet(n: number) {
  if (canSelectSet(n)) currentSet.value = n
}

function confirmReset() {
  showResetConfirm.value = true
}

function reset() {
  sets.value = createEmptySets()
  currentSet.value = 1
  matchState.value = 'ready'
  history.value = []
  editMode.value = false
  showResetConfirm.value = false
}

watch(matchWinner, (winner) => {
  if (winner) matchState.value = 'finished'
})
</script>

<style scoped>
.scorekeeper {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  max-width: 700px;
  margin: 0 auto;
}

/* Header */
.scorekeeper__header {
  position: relative;
  padding: var(--space-6) var(--space-8);
  overflow: hidden;
}

.scorekeeper__header-bg {
  position: absolute;
  inset: 0;
  background: var(--gradient-hero);
}

.scorekeeper__header-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 60% at 80% 50%, rgba(238,150,75,0.3) 0%, transparent 70%);
}

.scorekeeper__header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.scorekeeper__logo {
  flex-shrink: 0;
}

.scorekeeper__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: white;
}

.scorekeeper__subtitle {
  font-size: var(--font-size-xs);
  color: rgba(255,255,255,0.65);
  margin-top: 2px;
}

.scorekeeper__status-indicator {
  margin-left: auto;
}

.sk-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--color-coral);
  color: white;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  letter-spacing: 1px;
  animation: livePulse 2s infinite;
}
.sk-live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: white;
  animation: pulse 1.5s ease-in-out infinite;
}

.sk-finished-badge {
  background: rgba(34,197,94,0.2);
  color: #16a34a;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  letter-spacing: 1px;
}

.sk-ready-badge {
  background: rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.7);
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  letter-spacing: 1px;
}

/* Team config */
.scorekeeper__teams-config {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
}

.scorekeeper__team-input {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.team-input--b { align-items: flex-end; }

.team-input__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-muted);
}

.team-input__field {
  padding: 6px 10px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  background: white;
  width: 100%;
  max-width: 180px;
  outline: none;
  transition: border-color var(--transition-fast);
}
.team-input__field:focus { border-color: var(--color-navy); }
.team-input__field--b { text-align: right; }

.team-input__display {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}
.team-input__display--b { text-align: right; }

.scorekeeper__edit-btn {
  padding: 6px 10px;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--color-border);
  background: white;
  color: var(--color-muted);
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.scorekeeper__edit-btn:hover { border-color: var(--color-navy); color: var(--color-navy); }

/* Score display */
.scorekeeper__score-display {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-8) var(--space-6) var(--space-4);
}

.scorekeeper__team-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}
.team-block--b { align-items: flex-end; text-align: right; }

.team-block__avatar {
  width: 56px;
  height: 56px;
  background: rgba(13,59,102,0.1);
  color: var(--color-navy);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  border: 2px solid transparent;
  transition: all var(--transition-fast);
}
.team-block--b .team-block__avatar {
  background: rgba(238,150,75,0.1);
  color: var(--color-orange);
}
.team-block__avatar--lead {
  border-color: currentColor;
  box-shadow: 0 0 0 4px rgba(13,59,102,0.1);
}
.team-block--b .team-block__avatar--lead {
  box-shadow: 0 0 0 4px rgba(238,150,75,0.1);
}

.team-block__name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
}
.team-block__sets {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}

/* Center score */
.scorekeeper__center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.scorekeeper__set-scores {
  display: flex;
  gap: var(--space-1);
  min-height: 28px;
  align-items: center;
}

.set-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2px 8px;
  border-radius: var(--radius-md);
  background: var(--color-background);
  gap: 1px;
}
.set-result--win-a { background: rgba(13,59,102,0.08); }
.set-result--win-b { background: rgba(238,150,75,0.08); }

.set-result__label {
  font-size: 9px;
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  color: var(--color-muted);
  letter-spacing: 0.5px;
}
.set-result__score {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  white-space: nowrap;
}
.set-result__sep { color: var(--color-muted); margin: 0 2px; }

.scorekeeper__main-score {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.scorekeeper__score-num {
  font-size: 80px;
  font-weight: var(--font-weight-extrabold);
  color: var(--color-text);
  line-height: 1;
  min-width: 80px;
  text-align: center;
  transition: color var(--transition-fast);
}

.scorekeeper__score-num--winning {
  color: var(--color-coral);
}

.scorekeeper__score-num--a.scorekeeper__score-num--winning {
  color: var(--color-navy);
}

.score-input {
  width: 80px;
  text-align: center;
  font-size: 56px;
  font-weight: var(--font-weight-extrabold);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  padding: 0 4px;
  color: inherit;
  background: var(--color-background);
}
.score-input:focus { border-color: var(--color-coral); }

.scorekeeper__score-divider {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
}

.scorekeeper__vs {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-border);
}

.scorekeeper__set-indicator {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.scorekeeper__set-target {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}

.scorekeeper__winner-banner {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  background: linear-gradient(135deg, var(--color-yellow) 0%, var(--color-orange) 100%);
  padding: var(--space-3) var(--space-5);
  border-radius: var(--radius-lg);
  animation: fadeIn 0.4s ease;
}
.scorekeeper__winner-icon { font-size: var(--font-size-xl); }
.scorekeeper__winner-text {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-navy);
}

/* Set selector */
.scorekeeper__set-selector {
  display: flex;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-background);
}

.set-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  border: 1.5px solid var(--color-border);
  background: white;
  color: var(--color-muted);
  transition: all var(--transition-fast);
  cursor: pointer;
}
.set-btn:hover:not(.set-btn--disabled) {
  border-color: var(--color-coral);
  color: var(--color-coral);
}
.set-btn--active {
  background: var(--color-navy);
  border-color: var(--color-navy);
  color: white;
}
.set-btn--done {
  background: rgba(34,197,94,0.1);
  border-color: rgba(34,197,94,0.3);
  color: #16a34a;
}
.set-btn--disabled { opacity: 0.4; cursor: not-allowed; }

.set-btn__check {
  font-size: var(--font-size-xs);
}

/* Controls */
.scorekeeper__controls {
  padding: var(--space-6) var(--space-6) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.scorekeeper__point-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

.point-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  padding: var(--space-5) var(--space-4);
  border-radius: var(--radius-xl);
  font-family: var(--font-family);
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: var(--shadow-md);
}

.point-btn:active:not(:disabled) { transform: scale(0.97); }
.point-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.point-btn--a {
  background: var(--color-navy);
  color: white;
}
.point-btn--a:hover:not(:disabled) { background: #0a2d52; box-shadow: var(--shadow-lg); }

.point-btn--b {
  background: var(--color-orange);
  color: white;
}
.point-btn--b:hover:not(:disabled) { background: #d4783a; box-shadow: var(--shadow-lg); }

.point-btn__plus {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-extrabold);
  line-height: 1;
}
.point-btn__team {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  opacity: 0.85;
}

.scorekeeper__action-row {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 8px 14px;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  border: 1.5px solid var(--color-border);
  background: var(--color-white);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-family: var(--font-family);
  flex: 1;
  justify-content: center;
}
.action-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.action-btn:hover:not(:disabled) { background: var(--color-background); border-color: var(--color-navy); color: var(--color-navy); }

.action-btn--undo:hover:not(:disabled) { border-color: var(--color-muted); color: var(--color-text); }
.action-btn--finish-set { background: rgba(34,197,94,0.08); border-color: rgba(34,197,94,0.3); color: #16a34a; }
.action-btn--finish-set:hover:not(:disabled) { background: rgba(34,197,94,0.15); border-color: #16a34a; }
.action-btn--edit { }
.action-btn--edit-active { background: rgba(13,59,102,0.08); border-color: var(--color-navy); color: var(--color-navy); }
.action-btn--reset { border-color: rgba(249,87,56,0.3); color: var(--color-coral); background: rgba(249,87,56,0.05); }
.action-btn--reset:hover:not(:disabled) { background: rgba(249,87,56,0.1); border-color: var(--color-coral); }

.scorekeeper__finished-actions {
  padding: var(--space-6);
  display: flex;
  justify-content: center;
}

/* History */
.scorekeeper__history {
  padding: var(--space-4) var(--space-6) var(--space-6);
  border-top: 1px solid var(--color-border);
  background: var(--color-background);
}

.scorekeeper__history-title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: var(--space-3);
}

.history-grid {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.history-set {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-3) var(--space-4);
  min-width: 100px;
  text-align: center;
  transition: border-color var(--transition-fast);
}
.history-set--current {
  border-color: var(--color-coral);
  background: rgba(249,87,56,0.04);
}

.history-set__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  text-transform: uppercase;
  color: var(--color-muted);
  letter-spacing: 0.5px;
  margin-bottom: var(--space-2);
}

.history-set__score {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-extrabold);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.history-set__sep { color: var(--color-border); }
.history-set__winner { color: var(--color-coral); }

.history-set__result {
  margin-top: var(--space-1);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
}
.history-set__win { color: #16a34a; }
.history-set__loss { color: var(--color-muted); }

.history-set__in-progress {
  font-size: var(--font-size-xs);
  color: var(--color-coral);
  font-weight: var(--font-weight-medium);
  margin-top: var(--space-1);
}

/* Modal */
.scorekeeper__modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}
.scorekeeper__modal {
  background: white;
  border-radius: var(--radius-2xl);
  padding: var(--space-8);
  max-width: 400px;
  width: 90%;
  box-shadow: var(--shadow-xl);
  text-align: center;
}
.scorekeeper__modal h3 {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin-bottom: var(--space-3);
}
.scorekeeper__modal p {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
  margin-bottom: var(--space-6);
}
.scorekeeper__modal-actions {
  display: flex;
  gap: var(--space-3);
  justify-content: center;
}

/* Mobile */
@media (max-width: 480px) {
  .scorekeeper__score-num { font-size: 56px; min-width: 60px; }
  .scorekeeper__header-content { gap: var(--space-2); }
  .scorekeeper__controls { padding: var(--space-4); }
  .scorekeeper__action-row { flex-wrap: wrap; }
  .action-btn { flex: 1 1 calc(50% - var(--space-1)); min-width: 100px; }
}
</style>
