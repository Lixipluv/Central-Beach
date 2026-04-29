import type { ApiError } from '@/types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8900'

let authToken: string | null = null

export function setAuthToken(token: string | null) {
  authToken = token
  if (token) localStorage.setItem('cb_token', token)
  else localStorage.removeItem('cb_token')
}

export function getStoredToken(): string | null {
  return localStorage.getItem('cb_token')
}

function buildHeaders(extra?: Record<string, string>): HeadersInit {
  const token = authToken ?? getStoredToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extra,
  }
  if (token) headers['Authorization'] = `Bearer ${token}`
  return headers
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let err: ApiError = { message: 'Request failed', status: res.status }
    try {
      const body = await res.json()
      err = { ...err, ...body }
    } catch {
      // ignore parse error
    }
    throw err
  }
  if (res.status === 204) return undefined as unknown as T
  return res.json() as Promise<T>
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  extraHeaders?: Record<string, string>,
): Promise<T> {
  const url = `${BASE_URL}${path}`
  const res = await fetch(url, {
    method,
    headers: buildHeaders(extraHeaders),
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  return handleResponse<T>(res)
}

export const apiClient = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: <T>(path: string) => request<T>('DELETE', path),
}
