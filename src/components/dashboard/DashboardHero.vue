<template>
  <div class="hero">
    <!-- Beach court SVG background decoration -->
    <div class="hero__bg">
      <svg class="hero__court-svg" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <!-- Court lines -->
        <rect x="120" y="40" width="560" height="220" rx="4" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="2"/>
        <line x1="400" y1="40" x2="400" y2="260" stroke="rgba(255,255,255,0.07)" stroke-width="2"/>
        <line x1="120" y1="150" x2="680" y2="150" stroke="rgba(255,255,255,0.05)" stroke-width="1.5"/>
        <!-- Net -->
        <line x1="400" y1="80" x2="400" y2="220" stroke="rgba(255,255,255,0.15)" stroke-width="2.5"/>
        <line x1="380" y1="80" x2="420" y2="80" stroke="rgba(255,255,255,0.2)" stroke-width="3" stroke-linecap="round"/>
        <line x1="380" y1="220" x2="420" y2="220" stroke="rgba(255,255,255,0.2)" stroke-width="3" stroke-linecap="round"/>
        <!-- Volleyball -->
        <circle cx="640" cy="100" r="30" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/>
        <path d="M620 85 Q640 70 660 85" stroke="rgba(255,255,255,0.12)" stroke-width="1" fill="none"/>
        <path d="M615 105 Q630 90 650 100 Q665 110 655 125" stroke="rgba(255,255,255,0.12)" stroke-width="1" fill="none"/>
        <path d="M625 125 Q640 130 655 125" stroke="rgba(255,255,255,0.12)" stroke-width="1" fill="none"/>
        <!-- Second volleyball -->
        <circle cx="150" cy="200" r="20" fill="rgba(238,150,75,0.12)" stroke="rgba(238,150,75,0.25)" stroke-width="1.5"/>
      </svg>
    </div>

    <div class="hero__content">
      <div class="hero__text">
        <div class="hero__eyebrow">
          <span class="hero__volleyball-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M4.93 4.93l4.24 4.24"/><path d="M14.83 9.17l4.24-4.24"/>
              <path d="M14.83 14.83l4.24 4.24"/><path d="M9.17 14.83l-4.24 4.24"/>
              <circle cx="12" cy="12" r="4"/>
            </svg>
          </span>
          Beach Volleyball Tournament Platform
        </div>
        <h1 class="hero__title">
          Manage beach tournaments<br />
          <span class="hero__title-accent">with live precision.</span>
        </h1>
        <p class="hero__subtitle">
          Events, competitions, matches, teams and live scores in one place.
        </p>
      </div>

      <div class="hero__actions">
        <router-link to="/competitions/create" class="hero__btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Create Competition
        </router-link>
        <router-link to="/live" class="hero__btn-secondary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>
          </svg>
          Open Live Scorekeeper
        </router-link>
      </div>
    </div>

    <div class="hero__stats-strip">
      <div class="hero__stat">
        <span class="hero__stat-num">{{ stats.activeEvents }}</span>
        <span class="hero__stat-label">Active Events</span>
      </div>
      <div class="hero__stat-divider" />
      <div class="hero__stat">
        <span class="hero__stat-num">{{ stats.ongoingCompetitions }}</span>
        <span class="hero__stat-label">Competitions</span>
      </div>
      <div class="hero__stat-divider" />
      <div class="hero__stat">
        <span class="hero__stat-num">{{ stats.registeredTeams }}</span>
        <span class="hero__stat-label">Teams</span>
      </div>
      <div class="hero__stat-divider" />
      <div class="hero__stat">
        <span class="hero__stat-num live-num">{{ stats.liveMatches }}</span>
        <span class="hero__stat-label">Live Matches</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { DashboardStats } from '@/types'
defineProps<{ stats: DashboardStats }>()
</script>

<style scoped>
.hero {
  position: relative;
  background: var(--gradient-hero);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  margin-bottom: var(--space-8);
  box-shadow: var(--shadow-xl);
}

.hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero__court-svg {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.hero__content {
  position: relative;
  z-index: 1;
  padding: var(--space-12) var(--space-8) var(--space-6);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-8);
  flex-wrap: wrap;
}

.hero__text { max-width: 560px; }

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-yellow);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: var(--space-4);
}
.hero__volleyball-icon {
  display: flex;
  align-items: center;
}

.hero__title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-extrabold);
  color: white;
  line-height: 1.15;
  margin-bottom: var(--space-4);
  letter-spacing: -0.5px;
}
.hero__title-accent { color: var(--color-yellow); }

.hero__subtitle {
  font-size: var(--font-size-base);
  color: rgba(255,255,255,0.7);
  line-height: var(--line-height-relaxed);
}

.hero__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  align-self: center;
  min-width: 220px;
}

.hero__btn-primary,
.hero__btn-secondary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 12px 24px;
  border-radius: var(--radius-lg);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-fast);
  text-decoration: none;
  white-space: nowrap;
}

.hero__btn-primary {
  background: var(--color-coral);
  color: white;
  box-shadow: 0 4px 14px rgba(249,87,56,0.4);
}
.hero__btn-primary:hover { filter: brightness(1.08); box-shadow: 0 6px 20px rgba(249,87,56,0.5); transform: translateY(-1px); }

.hero__btn-secondary {
  background: rgba(255,255,255,0.12);
  color: white;
  border: 1.5px solid rgba(255,255,255,0.25);
  backdrop-filter: blur(8px);
}
.hero__btn-secondary:hover { background: rgba(255,255,255,0.2); border-color: rgba(255,255,255,0.4); }

.hero__stats-strip {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  padding: var(--space-4) var(--space-8);
  border-top: 1px solid rgba(255,255,255,0.1);
  background: rgba(0,0,0,0.15);
  backdrop-filter: blur(8px);
}

.hero__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 2px;
}
.hero__stat-num {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-extrabold);
  color: white;
  line-height: 1;
}
.live-num { color: var(--color-coral); }
.hero__stat-label {
  font-size: var(--font-size-xs);
  color: rgba(255,255,255,0.5);
  font-weight: var(--font-weight-medium);
}

.hero__stat-divider {
  width: 1px;
  height: 36px;
  background: rgba(255,255,255,0.1);
}

@media (max-width: 768px) {
  .hero__content { padding: var(--space-6) var(--space-5) var(--space-4); }
  .hero__title { font-size: var(--font-size-2xl); }
  .hero__actions { width: 100%; flex-direction: row; }
  .hero__stats-strip { padding: var(--space-3) var(--space-4); }
  .hero__stat-num { font-size: var(--font-size-xl); }
}
</style>
