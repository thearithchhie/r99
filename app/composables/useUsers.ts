import type { ApiEnvelope } from './useApi'
import type {
  ApiUser,
  UserListData,
  CreateUserPayload,
  UpdateUserPayload,
} from '~/types/user'

/**
 * Users list via `useAsyncData` (cached, shared across pages by its key).
 * Pulls a generous page the backend way (0-based `page`), then the page
 * component filters/paginates client-side — matching the demo's UX.
 */
export function useUsers() {
  const api = useApi()
  return useAsyncData<UserListData>('users', async () => {
    const res = await api<ApiEnvelope<UserListData>>('/api/v1/users', {
      query: { page: 0, size: 100 },
    })
    return res.data
  })
}

export async function createUser(payload: CreateUserPayload): Promise<ApiUser> {
  const res = await useApi()<ApiEnvelope<ApiUser>>('/api/v1/users', {
    method: 'POST',
    body: payload,
  })
  return res.data
}

export async function updateUser(uuid: string, payload: UpdateUserPayload): Promise<ApiUser> {
  const res = await useApi()<ApiEnvelope<ApiUser>>(`/api/v1/users/${uuid}`, {
    method: 'PATCH',
    body: payload,
  })
  return res.data
}

export async function deleteUser(uuid: string): Promise<void> {
  await useApi()(`/api/v1/users/${uuid}`, { method: 'DELETE' })
}
