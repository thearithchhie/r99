<script setup lang="ts">
import type { UserRole, UserStatus } from '~/types/user'

const search = defineModel<string>('search', { required: true })
const role = defineModel<UserRole | 'All'>('role', { required: true })
const status = defineModel<UserStatus | 'All'>('status', { required: true })

const roleOptions: { value: UserRole | 'All'; label: string }[] = [
  { value: 'All', label: 'All roles' },
  { value: 'Admin', label: 'Admin' },
  { value: 'Manager', label: 'Manager' },
  { value: 'User', label: 'User' },
]
const statusOptions: { value: UserStatus | 'All'; label: string }[] = [
  { value: 'All', label: 'All statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
  { value: 'Suspended', label: 'Suspended' },
]
</script>

<template>
  <div class="filters">
    <div class="filters__search">
      <UiInput v-model="search" type="search" label="Search users" placeholder="Search by name or email…">
        <template #icon>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        </template>
      </UiInput>
    </div>
    <div class="filters__selects">
      <UiSelect v-model="role" label="Role" :options="roleOptions" />
      <UiSelect v-model="status" label="Status" :options="statusOptions" />
    </div>
  </div>
</template>

<style scoped>
.filters { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
.filters__search { flex: 1 1 260px; max-width: 360px; }
.filters__selects { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
