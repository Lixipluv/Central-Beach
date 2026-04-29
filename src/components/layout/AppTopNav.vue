<template>
  <header class="topnav">
    <div class="topnav__left">
      <!-- Mobile hamburger -->
      <button class="topnav__hamburger" @click="uiStore.toggleMobileMenu()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <!-- Page title -->
      <div class="topnav__title">
        <span class="topnav__breadcrumb">Central Beach</span>
        <span class="topnav__sep">/</span>
        <span class="topnav__page">{{ currentTitle }}</span>
      </div>
    </div>

    <nav class="topnav__links">
      <router-link v-for="link in navLinks" :key="link.to" :to="link.to" class="topnav__link" :class="{ 'topnav__link--active': isActive(link.to) }">
        {{ link.label }}
      </router-link>
    </nav>

    <div class="topnav__right">
      <!-- API status -->
      <div class="topnav__api-status" :title="apiStatus.label">
        <span class="topnav__status-dot" :class="`topnav__status-dot--${apiStatus.type}`"></span>
        <span class="topnav__status-text">{{ apiStatus.label }}</span>
      </div>

      <!-- Notifications -->
      <button class="topnav__icon-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        <span class="topnav__notif-badge">3</span>
      </button>

      <!-- User menu -->
      <div class="topnav__user" @click="userMenuOpen = !userMenuOpen" ref="userMenuRef">
        <div class="topnav__avatar">{{ userInitials }}</div>
        <div class="topnav__user-info">
          <span class="topnav__user-name">{{ user?.name }}</span>
          <span class="topnav__user-role">{{ user?.role }}</span>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>

      <!-- User dropdown -->
      <transition name="slide-fade">
        <div v-if="userMenuOpen" class="topnav__dropdown">
          <div class="topnav__dropdown-header">
            <div class="topnav__avatar topnav__avatar--lg">{{ userInitials }}</div>
            <div>
              <div class="topnav__dropdown-name">{{ user?.name }}</div>
              <div class="topnav__dropdown-email">{{ user?.email }}</div>
            </div>
          </div>
          <div class="topnav__dropdown-divider"/>
          <router-link to="/settings" class="topnav__dropdown-item" @click="userMenuOpen = false">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            Settings
          </router-link>
          <div class="topnav__dropdown-divider"/>
          <button class="topnav__dropdown-item topnav__dropdown-item--danger" @click="handleLogout">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </button>
        </div>
      </transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useUiStore } from '@/stores/uiStore'

const authStore = useAuthStore()
const uiStore = useUiStore()
const route = useRoute()
const userMenuOpen = ref(false)
const userMenuRef = ref<HTMLElement>()

const user = computed(() => authStore.user)
const userInitials = computed(() => {
  if (!user.value?.name) return 'U'
  return user.value.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
})

const currentTitle = computed(() => {
  return (route.meta?.title as string) ?? 'Dashboard'
})

const apiStatus = computed(() => ({
  type: 'warning',
  label: 'Mock Data',
}))

const navLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/events', label: 'Events' },
  { to: '/competitions', label: 'Competitions' },
  { to: '/live', label: 'Live Score' },
  { to: '/statistics', label: 'Statistics' },
  { to: '/settings', label: 'Settings' },
]

function isActive(path: string) {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}

function handleLogout() {
  authStore.logout()
  userMenuOpen.value = false
}

function handleClickOutside(e: MouseEvent) {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target as Node)) {
    userMenuOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<style scoped>
.topnav {
  position: fixed;
  top: 0;
  right: 0;
  left: var(--sidebar-width);
  height: var(--topnav-height);
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 0 var(--space-6);
  z-index: 90;
  transition: left var(--transition-normal);
}

.topnav__left {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-shrink: 0;
}

.topnav__hamburger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  color: var(--color-muted);
  transition: all var(--transition-fast);
}
.topnav__hamburger:hover { background: var(--color-background); color: var(--color-text); }

.topnav__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--font-size-sm);
}
.topnav__breadcrumb { color: var(--color-muted); }
.topnav__sep { color: var(--color-border); }
.topnav__page { color: var(--color-text); font-weight: var(--font-weight-semibold); }

.topnav__links {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  flex: 1;
  justify-content: center;
}

.topnav__link {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-muted);
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.topnav__link:hover { background: var(--color-background); color: var(--color-text); }
.topnav__link--active {
  background: rgba(249, 87, 56, 0.08);
  color: var(--color-coral);
  font-weight: var(--font-weight-semibold);
}

.topnav__right {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-shrink: 0;
  position: relative;
}

.topnav__api-status {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: 4px var(--space-3);
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  cursor: default;
}

.topnav__status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
.topnav__status-dot--success { background: var(--color-success); }
.topnav__status-dot--warning { background: var(--color-warning); }
.topnav__status-dot--error { background: var(--color-danger); animation: livePulse 2s infinite; }

.topnav__status-text {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
  font-weight: var(--font-weight-medium);
}

.topnav__icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  color: var(--color-muted);
  transition: all var(--transition-fast);
}
.topnav__icon-btn:hover { background: var(--color-background); color: var(--color-text); }

.topnav__notif-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 16px;
  height: 16px;
  background: var(--color-coral);
  color: white;
  font-size: 9px;
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
}

.topnav__user {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  border: 1px solid transparent;
}
.topnav__user:hover { background: var(--color-background); border-color: var(--color-border); }

.topnav__avatar {
  width: 32px;
  height: 32px;
  background: var(--gradient-coral);
  color: white;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  flex-shrink: 0;
}
.topnav__avatar--lg { width: 40px; height: 40px; font-size: var(--font-size-sm); }

.topnav__user-info {
  display: flex;
  flex-direction: column;
}
.topnav__user-name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  line-height: 1.2;
}
.topnav__user-role {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
  text-transform: capitalize;
  line-height: 1.2;
}

.topnav__dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 240px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  z-index: 200;
}

.topnav__dropdown-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
}
.topnav__dropdown-name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}
.topnav__dropdown-email {
  font-size: var(--font-size-xs);
  color: var(--color-muted);
}
.topnav__dropdown-divider {
  height: 1px;
  background: var(--color-border);
}
.topnav__dropdown-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-3) var(--space-4);
  font-size: var(--font-size-sm);
  color: var(--color-text);
  transition: background var(--transition-fast);
  text-align: left;
}
.topnav__dropdown-item:hover { background: var(--color-background); }
.topnav__dropdown-item--danger { color: var(--color-coral); }
.topnav__dropdown-item--danger:hover { background: rgba(249, 87, 56, 0.05); }

@media (max-width: 1024px) {
  .topnav__links { display: none; }
}

@media (max-width: 768px) {
  .topnav {
    left: 0 !important;
    padding: 0 var(--space-4);
  }
  .topnav__hamburger { display: flex; }
  .topnav__title { display: none; }
  .topnav__api-status { display: none; }
  .topnav__user-info { display: none; }
}
</style>
