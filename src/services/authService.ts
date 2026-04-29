import { apiClient, setAuthToken } from './apiClient'
import type { AuthToken, User, LoginDto } from '@/types'

interface LoginResponse {
  access_token: string
  token_type: string
  expires_in: number
  user?: User
}

export const authService = {
  async login(dto: LoginDto): Promise<{ token: AuthToken; user?: User }> {
    const res = await apiClient.post<LoginResponse>('/auth/login', dto)
    const token: AuthToken = {
      accessToken: res.access_token,
      tokenType: 'Bearer',
      expiresIn: res.expires_in ?? 3600,
    }
    setAuthToken(token.accessToken)
    return { token, user: res.user }
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post('/api/v1/auth/logout')
    } finally {
      setAuthToken(null)
    }
  },

  getGoogleAuthUrl(): string {
    const base = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8900'
    return `${base}/auth/google`
  },
}
