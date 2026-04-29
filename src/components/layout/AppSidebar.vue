<template>
  <aside class="sidebar" :class="{ 'sidebar--collapsed': !isOpen, 'sidebar--mobile-open': mobileOpen }">
    <!-- Logo -->
    <div class="sidebar__logo">
      <div class="sidebar__logo-icon">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="13" fill="#F95738" stroke="white" stroke-width="1.5"/>
          <path d="M7 14 Q14 7 21 14 Q14 21 7 14Z" fill="white" opacity="0.9"/>
          <circle cx="14" cy="14" r="2" fill="#F95738"/>
        </svg>
      </div>
      <transition name="label-fade">
        <span v-if="isOpen" class="sidebar__logo-text">Central Beach</span>
      </transition>
    </div>

    <!-- Navigation -->
    <nav class="sidebar__nav">
      <div class="sidebar__section-label" v-if="isOpen">Overview</div>
      <router-link
        v-for="item in primaryNav"
        :key="item.to"
        :to="item.to"
        class="sidebar__item"
        :class="{ 'sidebar__item--active': isActive(item.to) }"
        :title="!isOpen ? item.label : undefined"
        @click="closeMobile"
      >
        <span class="sidebar__item-icon" v-html="item.icon" />
        <transition name="label-fade">
          <span v-if="isOpen" class="sidebar__item-label">{{ item.label }}</span>
        </transition>
        <transition name="label-fade">
          <span v-if="isOpen && item.badge" class="sidebar__badge">{{ item.badge }}</span>
        </transition>
      </router-link>

      <div class="sidebar__divider" />

      <div class="sidebar__section-label" v-if="isOpen">Management</div>
      <router-link
        v-for="item in mgmtNav"
        :key="item.to"
        :to="item.to"
        class="sidebar__item"
        :class="{ 'sidebar__item--active': isActive(item.to) }"
        :title="!isOpen ? item.label : undefined"
        @click="closeMobile"
      >
        <span class="sidebar__item-icon" v-html="item.icon" />
        <transition name="label-fade">
          <span v-if="isOpen" class="sidebar__item-label">{{ item.label }}</span>
        </transition>
      </router-link>

      <div class="sidebar__divider" />

      <router-link
        to="/settings"
        class="sidebar__item"
        :class="{ 'sidebar__item--active': isActive('/settings') }"
        :title="!isOpen ? 'Settings' : undefined"
        @click="closeMobile"
      >
        <span class="sidebar__item-icon" v-html="settingsIcon" />
        <transition name="label-fade">
          <span v-if="isOpen" class="sidebar__item-label">Settings</span>
        </transition>
      </router-link>
    </nav>

    <!-- Toggle button (desktop) -->
    <button class="sidebar__toggle" @click="toggleSidebar" :title="isOpen ? 'Collapse sidebar' : 'Expand sidebar'">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          :d="isOpen ? 'M10 3L5 8L10 13' : 'M6 3L11 8L6 13'"
          stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
      </svg>
    </button>
  </aside>
  <!-- Mobile backdrop -->
  <div v-if="mobileOpen" class="sidebar-backdrop" @click="closeMobile" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()
const route = useRoute()

const isOpen = computed(() => uiStore.sidebarOpen)
const mobileOpen = computed(() => uiStore.mobileMenuOpen)

function toggleSidebar() { uiStore.toggleSidebar() }
function closeMobile() { uiStore.mobileMenuOpen = false }

function isActive(path: string) {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}

const primaryNav = [
  {
    to: '/dashboard', label: 'Dashboard',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
  },
  {
    to: '/live', label: 'Live Score', badge: '2',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
  },
  {
    to: '/statistics', label: 'Statistics',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
  },
  {
    to: '/rankings', label: 'Rankings',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21l4-4 4 4M3 7l5 5 4-4 4 3 5-5"/></svg>`
  },
]

const mgmtNav = [
  {
    to: '/events', label: 'Events',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
  },
  {
    to: '/competitions', label: 'Competitions',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`
  },
  {
    to: '/matches', label: 'Matches',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l4.24 4.24"/><path d="M14.83 9.17l4.24-4.24"/><path d="M14.83 14.83l4.24 4.24"/><path d="M9.17 14.83l-4.24 4.24"/><circle cx="12" cy="12" r="4"/></svg>`
  },
  {
    to: '/teams', label: 'Teams',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  },
  {
    to: '/players', label: 'Players',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>`
  },
]

const settingsIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: var(--sidebar-width);
  background: var(--color-navy);
  display: flex;
  flex-direction: column;
  z-index: 100;
  transition: width var(--transition-normal);
  overflow: hidden;
}

.sidebar--collapsed {
  width: var(--sidebar-collapsed-width);
}

.sidebar__logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-5) var(--space-4);
  height: var(--topnav-height);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  flex-shrink: 0;
  overflow: hidden;
}

.sidebar__logo-icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
}

.sidebar__logo-text {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: #FFFFFF;
  white-space: nowrap;
  letter-spacing: -0.3px;
}

.sidebar__nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: var(--space-4) var(--space-2);
  scrollbar-width: none;
}
.sidebar__nav::-webkit-scrollbar { display: none; }

.sidebar__section-label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: rgba(255,255,255,0.35);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  padding: var(--space-2) var(--space-3);
  white-space: nowrap;
  overflow: hidden;
}

.sidebar__item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: rgba(255,255,255,0.6);
  transition: all var(--transition-fast);
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-decoration: none;
  position: relative;
}

.sidebar__item:hover {
  background: rgba(255,255,255,0.08);
  color: rgba(255,255,255,0.9);
}

.sidebar__item--active {
  background: rgba(249, 87, 56, 0.15);
  color: #FFFFFF;
}

.sidebar__item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 60%;
  background: var(--color-coral);
  border-radius: 0 2px 2px 0;
}

.sidebar__item-icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sidebar__item-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  flex: 1;
}

.sidebar__badge {
  background: var(--color-coral);
  color: white;
  font-size: 10px;
  font-weight: var(--font-weight-bold);
  padding: 1px 6px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}

.sidebar__divider {
  height: 1px;
  background: rgba(255,255,255,0.06);
  margin: var(--space-2) var(--space-3);
}

.sidebar__toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: var(--space-4);
  color: rgba(255,255,255,0.4);
  border-top: 1px solid rgba(255,255,255,0.06);
  transition: color var(--transition-fast);
  flex-shrink: 0;
}
.sidebar__toggle:hover { color: rgba(255,255,255,0.8); }

.sidebar-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 99;
}

/* Label fade transition */
.label-fade-enter-active { transition: opacity var(--transition-fast), transform var(--transition-fast); }
.label-fade-leave-active { transition: opacity 100ms, transform 100ms; }
.label-fade-enter-from { opacity: 0; transform: translateX(-4px); }
.label-fade-leave-to { opacity: 0; transform: translateX(-4px); }

/* Mobile */
@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    width: var(--sidebar-width) !important;
  }
  .sidebar--mobile-open {
    transform: translateX(0);
  }
  .sidebar-backdrop {
    display: block;
  }
  .sidebar__toggle {
    display: none;
  }
}
</style>
