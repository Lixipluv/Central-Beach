import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, AuthToken } from '@/types'
import { getStoredToken, setAuthToken } from '@/services/apiClient'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>({
    id: 'u1',
    name: 'Ana Ribeiro',
    email: 'ana@centralbeach.com.br',
    role: 'admin',
    createdAt: '2026-01-01T00:00:00Z',
  })
  const token = ref<AuthToken | null>(null)

  const isAuthenticated = computed(() => !!user.value)

  function setUser(u: User | null) {
    user.value = u
  }

  function setToken(t: AuthToken | null) {
    token.value = t
    setAuthToken(t?.accessToken ?? null)
  }

  function logout() {
    user.value = null
    token.value = null
    setAuthToken(null)
  }

  function initFromStorage() {
    const stored = getStoredToken()
    if (stored && !token.value) {
      token.value = { accessToken: stored, tokenType: 'Bearer', expiresIn: 3600 }
    }
  }

  return { user, token, isAuthenticated, setUser, setToken, logout, initFromStorage }
})
