/** A user as returned by the backend (GET /api/v1/users). */
export interface ApiUser {
  id: number
  uuid: string
  name: string
  phone: string
  role: string
  status: string
  created_at: string
  created_by: string | null
  updated_at: string
  updated_by: string | null
}

/** Pagination metadata shared by all list endpoints. */
export interface PageMeta {
  page: number
  per_page: number
  total: number
  total_pages: number
  has_next: boolean
  has_previous: boolean
}

export interface UserListData {
  users: ApiUser[]
  meta: PageMeta
}

export interface CreateUserPayload {
  name: string
  phone: string
  password: string
}

export interface UpdateUserPayload {
  name: string
  phone: string
}
