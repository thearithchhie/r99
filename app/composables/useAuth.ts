import type { ApiEnvelope } from './useApi'

export interface SessionUser {
  uuid: string
  name: string
  phone: string
  role: string
  status?: string
  permissions?: Record<string, string[]>
}

const TOKEN_KEY = 'access_token'
const USER_KEY = 'current_user'

/** Authentication state + actions, backed by localStorage. */
export function useAuth() {
  const token = useState<string | null>('auth.token', () => null)
  const user = useState<SessionUser | null>('auth.user', () => null)
  const isLoggedIn = computed(() => !!token.value)

  /** Restore session from localStorage (called by the client auth plugin). */
  function hydrate() {
    if (!import.meta.client) return
    token.value = localStorage.getItem(TOKEN_KEY)
    const raw = localStorage.getItem(USER_KEY)
    if (raw) {
      try { user.value = JSON.parse(raw) } catch { /* ignore */ }
    }
  }

  async function login(phone: string, password: string) {
    const api = useApi()
    const auth = await api<ApiEnvelope<{ access_token: string }>>('/api/v1/auth/login', {
      method: 'POST',
      body: { phone, password },
    })
    token.value = auth.data.access_token
    localStorage.setItem(TOKEN_KEY, token.value)

    const me = await api<ApiEnvelope<SessionUser>>('/api/v1/auth/current-user')
    user.value = me.data
    localStorage.setItem(USER_KEY, JSON.stringify(me.data))
  }

  function logout() {
    token.value = null
    user.value = null
    if (import.meta.client) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    }
    navigateTo('/login')
  }

  return { token, user, isLoggedIn, hydrate, login, logout }
}
