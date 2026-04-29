<template>
  <div class="app-shell" :class="{ 'app-shell--collapsed': !sidebarOpen }">
    <AppSidebar />
    <AppTopNav />
    <main class="app-shell__main">
      <div class="app-shell__content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppSidebar from './AppSidebar.vue'
import AppTopNav from './AppTopNav.vue'
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()
const sidebarOpen = computed(() => uiStore.sidebarOpen)
</script>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
}

.app-shell__main {
  flex: 1;
  margin-left: var(--sidebar-width);
  margin-top: var(--topnav-height);
  transition: margin-left var(--transition-normal);
  min-height: calc(100vh - var(--topnav-height));
}

.app-shell--collapsed .app-shell__main {
  margin-left: var(--sidebar-collapsed-width);
}

.app-shell__content {
  padding: var(--space-6);
  max-width: var(--content-max-width);
  animation: fadeIn 0.3s ease;
}

@media (max-width: 768px) {
  .app-shell__main {
    margin-left: 0 !important;
  }
  .app-shell__content {
    padding: var(--space-4);
  }
}
</style>
