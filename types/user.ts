export type UserRole = 'Admin' | 'Manager' | 'User'
export type UserStatus = 'Active' | 'Inactive' | 'Suspended'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  status: UserStatus
  /** ISO date, YYYY-MM-DD */
  createdAt: string
}
