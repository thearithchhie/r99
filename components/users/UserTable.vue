<script setup lang="ts">
import type { User, UserRole, UserStatus } from '~/types/user'
import type { BadgeVariant } from '~/types/ui'

defineProps<{ users: User[] }>()
const emit = defineEmits<{ edit: [user: User]; delete: [user: User] }>()
const formatDate = useFormatDate()

const roleVariant: Record<UserRole, BadgeVariant> = { Admin: 'solid', Manager: 'secondary', User: 'outline' }
const statusVariant: Record<UserStatus, BadgeVariant> = { Active: 'success', Inactive: 'neutral', Suspended: 'danger' }
</script>

<template>
  <div class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th scope="col" class="table__avatar">Avatar</th>
          <th scope="col">Name</th>
          <th scope="col">Email</th>
          <th scope="col">Role</th>
          <th scope="col">Status</th>
          <th scope="col">Created</th>
          <th scope="col" class="table__actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td class="table__avatar"><UiAvatar :name="user.name" /></td>
          <td class="table__name">{{ user.name }}</td>
          <td class="table__muted">{{ user.email }}</td>
          <td><UiBadge :variant="roleVariant[user.role]">{{ user.role }}</UiBadge></td>
          <td><UiBadge :variant="statusVariant[user.status]" dot>{{ user.status }}</UiBadge></td>
          <td class="table__muted table__nowrap">
            <time :datetime="user.createdAt">{{ formatDate(user.createdAt) }}</time>
          </td>
          <td class="table__actions">
            <div class="table__buttons">
              <UiButton variant="outline" size="sm" :aria-label="`Edit ${user.name}`" @click="emit('edit', user)">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
                Edit
              </UiButton>
              <UiButton variant="destructive" size="sm" :aria-label="`Delete ${user.name}`" @click="emit('delete', user)">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                Delete
              </UiButton>
            </div>
          </td>
        </tr>
        <tr v-if="users.length === 0">
          <td colspan="7" class="table__empty">No users match your filters.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-wrap { overflow-x: auto; }
.table { width: 100%; min-width: 860px; border-collapse: collapse; text-align: left; }
.table th {
  padding: 12px; font-size: 13px; font-weight: 500; color: var(--muted-foreground);
  border-bottom: 1px solid var(--border); white-space: nowrap;
}
.table td { padding: 10px 12px; border-bottom: 1px solid var(--muted); vertical-align: middle; }
.table tbody tr:hover td { background: var(--background); }
.table tbody tr:last-child td { border-bottom: 0; }
.table__avatar { padding-left: 20px !important; width: 72px; }
.table__actions { padding-right: 20px !important; text-align: right; }
.table__name { font-weight: 500; white-space: nowrap; }
.table__muted { color: var(--secondary-foreground); }
.table__nowrap { white-space: nowrap; }
.table__buttons { display: flex; justify-content: flex-end; gap: 6px; }
.table__empty { padding: 40px 20px !important; text-align: center; color: var(--muted-foreground); }
</style>
