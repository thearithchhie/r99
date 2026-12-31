/** Backend response envelope — every endpoint wraps its payload in `data`. */
export interface ApiEnvelope<T> {
  success: boolean
  message?: string
  data: T
}

/**
 * Configured `$fetch` instance: injects the bearer token (shared via the
 * `auth.token` useState), and on 401 clears the session and bounces to login.
 */
export function useApi() {
  const token = useState<string | null>('auth.token', () => null)

  return $fetch.create({
    onRequest({ options }) {
      if (token.value) {
        const headers = new Headers(options.headers)
        headers.set('Authorization', `Bearer ${token.value}`)
        options.headers = headers
      }
    },
    onResponseError({ response }) {
      if (response.status === 401) {
        token.value = null
        if (import.meta.client) {
          localStorage.removeItem('access_token')
          localStorage.removeItem('current_user')
        }
        navigateTo('/login')
      }
    },
  })
}
