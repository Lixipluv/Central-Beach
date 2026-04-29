<template>
  <div class="settings-view">
    <PageHeader title="Settings" subtitle="Manage your account and application settings" />

    <div class="settings-layout">
      <!-- Sidebar nav -->
      <nav class="settings-nav">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="settings-nav__item"
          :class="{ 'settings-nav__item--active': activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <span v-html="tab.icon" />
          {{ tab.label }}
        </button>
      </nav>

      <!-- Content -->
      <div class="settings-content">
        <!-- Profile -->
        <BaseCard v-if="activeTab === 'profile'" title="Profile" subtitle="Update your personal information">
          <div class="profile-section">
            <div class="profile-avatar-row">
              <div class="profile-avatar">AR</div>
              <div>
                <h3 class="profile-username">Ana Ribeiro</h3>
                <p class="profile-role">Administrator</p>
              </div>
              <BaseButton variant="secondary" size="sm">Change Photo</BaseButton>
            </div>
            <div class="form">
              <div class="form__row form__row--2">
                <div class="form__field"><label class="form__label">Full Name</label><input class="form__input" value="Ana Ribeiro" /></div>
                <div class="form__field"><label class="form__label">Email</label><input class="form__input" value="ana@centralbeach.com.br" type="email" /></div>
              </div>
              <div class="form__row form__row--2">
                <div class="form__field"><label class="form__label">Role</label><input class="form__input" value="Administrator" disabled /></div>
                <div class="form__field"><label class="form__label">Organization</label><input class="form__input" value="Central Beach" /></div>
              </div>
              <div class="form__actions">
                <BaseButton variant="coral">Save Changes</BaseButton>
              </div>
            </div>
          </div>
        </BaseCard>

        <!-- Organization -->
        <BaseCard v-if="activeTab === 'org'" title="Organization" subtitle="Manage your organization settings">
          <div class="form">
            <div class="form__field"><label class="form__label">Organization Name</label><input class="form__input" value="Central Beach" /></div>
            <div class="form__field"><label class="form__label">Website</label><input class="form__input" placeholder="https://..." /></div>
            <div class="form__field"><label class="form__label">Contact Email</label><input class="form__input" value="contact@centralbeach.com.br" /></div>
            <div class="form__actions"><BaseButton variant="coral">Save</BaseButton></div>
          </div>
        </BaseCard>

        <!-- API -->
        <BaseCard v-if="activeTab === 'api'" title="API Configuration" subtitle="Backend connection settings">
          <div class="api-section">
            <div class="api-status-row">
              <div class="api-status">
                <span class="api-status__dot api-status__dot--warning" />
                <div>
                  <div class="api-status__label">API Status</div>
                  <div class="api-status__value">Using mock data (API unreachable)</div>
                </div>
              </div>
            </div>
            <div class="form">
              <div class="form__field">
                <label class="form__label">API Base URL</label>
                <input class="form__input" :value="apiBaseUrl" />
                <span class="form__hint">Configure via VITE_API_BASE_URL environment variable</span>
              </div>
              <div class="form__field">
                <label class="form__label">Bearer Token</label>
                <input class="form__input" type="password" placeholder="Enter token or login to generate" />
              </div>
              <div class="form__actions">
                <BaseButton variant="secondary" size="sm">Test Connection</BaseButton>
                <BaseButton variant="coral">Save</BaseButton>
              </div>
            </div>
          </div>
        </BaseCard>

        <!-- Notifications -->
        <BaseCard v-if="activeTab === 'notifications'" title="Notifications" subtitle="Control what you receive">
          <div class="notif-list">
            <div class="notif-item" v-for="item in notifItems" :key="item.label">
              <div>
                <div class="notif-item__label">{{ item.label }}</div>
                <div class="notif-item__desc">{{ item.desc }}</div>
              </div>
              <label class="toggle">
                <input type="checkbox" :checked="item.default" class="toggle__input" />
                <span class="toggle__track"><span class="toggle__thumb" /></span>
              </label>
            </div>
          </div>
        </BaseCard>

        <!-- Security -->
        <BaseCard v-if="activeTab === 'security'" title="Security" subtitle="Password and authentication">
          <div class="form">
            <div class="form__field"><label class="form__label">Current Password</label><input class="form__input" type="password" /></div>
            <div class="form__field"><label class="form__label">New Password</label><input class="form__input" type="password" /></div>
            <div class="form__field"><label class="form__label">Confirm Password</label><input class="form__input" type="password" /></div>
            <div class="form__actions"><BaseButton variant="coral">Update Password</BaseButton></div>
          </div>
          <div class="security-section">
            <h4 class="security-section__title">Sign Out</h4>
            <p class="security-section__desc">Sign out from all devices and sessions.</p>
            <BaseButton variant="danger" size="sm" @click="$router.push('/')">Sign Out</BaseButton>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const activeTab = ref('profile')
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8900'

const tabs = [
  { id: 'profile', label: 'Profile', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>` },
  { id: 'org', label: 'Organization', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
  { id: 'api', label: 'API', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>` },
  { id: 'notifications', label: 'Notifications', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>` },
  { id: 'security', label: 'Security', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
]

const notifItems = [
  { label: 'Live Match Alerts', desc: 'Get notified when a match goes live', default: true },
  { label: 'Score Updates', desc: 'Receive score updates for tracked matches', default: true },
  { label: 'Event Reminders', desc: 'Reminders before scheduled events start', default: false },
  { label: 'Registration Deadlines', desc: 'Alerts for upcoming registration deadlines', default: true },
  { label: 'Competition Results', desc: 'Final results and standings updates', default: false },
]
</script>

<style scoped>
.settings-view { animation: fadeIn 0.3s ease; }
.settings-layout { display: grid; grid-template-columns: 200px 1fr; gap: var(--space-6); align-items: start; }

.settings-nav { background: var(--color-white); border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: var(--space-3); display: flex; flex-direction: column; gap: var(--space-1); box-shadow: var(--shadow-sm); }
.settings-nav__item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-3); border-radius: var(--radius-md); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); color: var(--color-muted); background: transparent; border: none; cursor: pointer; transition: all var(--transition-fast); text-align: left; width: 100%; }
.settings-nav__item:hover { background: var(--color-background); color: var(--color-text); }
.settings-nav__item--active { background: rgba(249,87,56,0.08); color: var(--color-coral); font-weight: var(--font-weight-semibold); }

.profile-section { display: flex; flex-direction: column; gap: var(--space-6); }
.profile-avatar-row { display: flex; align-items: center; gap: var(--space-4); padding-bottom: var(--space-5); border-bottom: 1px solid var(--color-border); }
.profile-avatar { width: 64px; height: 64px; background: var(--gradient-coral); color: white; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); flex-shrink: 0; }
.profile-username { font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-text); }
.profile-role { font-size: var(--font-size-sm); color: var(--color-muted); }

.form { display: flex; flex-direction: column; gap: var(--space-4); }
.form__row { display: flex; flex-direction: column; gap: var(--space-2); }
.form__row--2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.form__field { display: flex; flex-direction: column; gap: var(--space-1); }
.form__label { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.form__input { padding: 10px 14px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); font-size: var(--font-size-sm); color: var(--color-text); background: white; outline: none; transition: border-color var(--transition-fast); font-family: var(--font-family); }
.form__input:focus { border-color: var(--color-navy); }
.form__input:disabled { background: var(--color-background); color: var(--color-muted); cursor: not-allowed; }
.form__hint { font-size: var(--font-size-xs); color: var(--color-muted); }
.form__actions { display: flex; justify-content: flex-end; gap: var(--space-3); padding-top: var(--space-2); }

.api-status-row { padding: var(--space-4); background: var(--color-background); border-radius: var(--radius-lg); margin-bottom: var(--space-5); }
.api-status { display: flex; align-items: center; gap: var(--space-3); }
.api-status__dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.api-status__dot--warning { background: var(--color-yellow); }
.api-status__dot--success { background: var(--color-success); }
.api-status__label { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.api-status__value { font-size: var(--font-size-xs); color: var(--color-muted); }

.notif-list { display: flex; flex-direction: column; }
.notif-item { display: flex; align-items: center; justify-content: space-between; padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); gap: var(--space-6); }
.notif-item:last-child { border-bottom: none; }
.notif-item__label { font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); }
.notif-item__desc { font-size: var(--font-size-xs); color: var(--color-muted); margin-top: 2px; }

.toggle { position: relative; display: inline-block; cursor: pointer; }
.toggle__input { position: absolute; opacity: 0; width: 0; height: 0; }
.toggle__track { display: block; width: 40px; height: 22px; background: var(--color-border); border-radius: var(--radius-full); transition: background var(--transition-fast); position: relative; }
.toggle__thumb { position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: white; transition: transform var(--transition-fast); box-shadow: var(--shadow-sm); }
.toggle__input:checked + .toggle__track { background: var(--color-coral); }
.toggle__input:checked + .toggle__track .toggle__thumb { transform: translateX(18px); }

.security-section { border-top: 1px solid var(--color-border); padding-top: var(--space-6); margin-top: var(--space-4); }
.security-section__title { font-size: var(--font-size-base); font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-2); }
.security-section__desc { font-size: var(--font-size-sm); color: var(--color-muted); margin-bottom: var(--space-4); }

@media (max-width: 768px) {
  .settings-layout { grid-template-columns: 1fr; }
  .settings-nav { flex-direction: row; flex-wrap: wrap; }
  .form__row--2 { grid-template-columns: 1fr; }
}
</style>
