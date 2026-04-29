import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { title: 'Dashboard' },
    },
    {
      path: '/events',
      name: 'events',
      component: () => import('@/views/events/EventsView.vue'),
      meta: { title: 'Events' },
    },
    {
      path: '/events/create',
      name: 'events-create',
      component: () => import('@/views/events/EventCreateView.vue'),
      meta: { title: 'Create Event' },
    },
    {
      path: '/events/:id',
      name: 'events-detail',
      component: () => import('@/views/events/EventDetailView.vue'),
      meta: { title: 'Event Detail' },
    },
    {
      path: '/competitions',
      name: 'competitions',
      component: () => import('@/views/competitions/CompetitionsView.vue'),
      meta: { title: 'Competitions' },
    },
    {
      path: '/competitions/create',
      name: 'competitions-create',
      component: () => import('@/views/competitions/CompetitionCreateView.vue'),
      meta: { title: 'Create Competition' },
    },
    {
      path: '/competitions/:id',
      name: 'competitions-detail',
      component: () => import('@/views/competitions/CompetitionDetailView.vue'),
      meta: { title: 'Competition Detail' },
    },
    {
      path: '/live',
      name: 'live',
      component: () => import('@/views/LiveScorekeeperView.vue'),
      meta: { title: 'Live Scorekeeper' },
    },
    {
      path: '/matches',
      name: 'matches',
      component: () => import('@/views/MatchesView.vue'),
      meta: { title: 'Matches' },
    },
    {
      path: '/matches/:id',
      name: 'matches-detail',
      component: () => import('@/views/MatchDetailView.vue'),
      meta: { title: 'Match Detail' },
    },
    {
      path: '/teams',
      name: 'teams',
      component: () => import('@/views/TeamsView.vue'),
      meta: { title: 'Teams' },
    },
    {
      path: '/players',
      name: 'players',
      component: () => import('@/views/PlayersView.vue'),
      meta: { title: 'Players' },
    },
    {
      path: '/statistics',
      name: 'statistics',
      component: () => import('@/views/StatisticsView.vue'),
      meta: { title: 'Statistics' },
    },
    {
      path: '/rankings',
      name: 'rankings',
      component: () => import('@/views/RankingsView.vue'),
      meta: { title: 'Rankings' },
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue'),
      meta: { title: 'Settings' },
    },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Central Beach` : 'Central Beach'
})

export default router
