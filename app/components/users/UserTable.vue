<script setup lang="ts">
import type { ApiUser } from '~/types/user'
import type { BadgeVariant } from '~/types/ui'

defineProps<{ users: ApiUser[] }>()
const emit = defineEmits<{ edit: [user: ApiUser]; delete: [user: ApiUser] }>()
const formatDate = useFormatDate()

function roleVariant(role: string): BadgeVariant {
  return role?.toUpperCase() === 'ADMIN' ? 'solid' : 'secondary'
}
function statusVariant(status: string): BadgeVariant {
  return status?.toUpperCase() === 'ACTIVE' ? 'success' : 'neutral'
}
</script>

<template>
  <div class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th scope="col" class="table__avatar">Avatar</th>
          <th scope="col">Name</th>
          <th scope="col">Phone</th>
          <th scope="col">Role</th>
          <th scope="col">Status</th>
          <th scope="col">Created</th>
          <th scope="col" class="table__actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.uuid">
          <td class="table__avatar"><UiAvatar :name="user.name" /></td>
          <td class="table__name">{{ user.name }}</td>
          <td class="table__muted">{{ user.phone }}</td>
          <td class="table__role">
            <UiBadge v-if="user.role" :variant="roleVariant(user.role)">{{ user.role }}</UiBadge>
            <span v-else class="table__muted">—</span>
          </td>
          <td><UiBadge :variant="statusVariant(user.status)" dot>{{ user.status }}</UiBadge></td>
          <td class="table__muted table__nowrap">
            <time :datetime="user.created_at">{{ formatDate(user.created_at) }}</time>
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
/* Tablet and small laptop: drop "Created" so the action buttons stay on screen. */
@media (max-width: 1180px) {
  .table { min-width: 0; }
  .table th:nth-child(6), .table td:nth-child(6) { display: none; }
  .table th, .table td { padding-left: 8px; padding-right: 8px; }
  .table__avatar { padding-left: 16px !important; width: 60px; }
  .table__actions { padding-right: 16px !important; }
}

/* Phone and narrow tablet: one card per user instead of a wide table. */
@media (max-width: 760px) {
  .table, .table tbody { display: block; }
  .table thead { display: none; }
  .table tr {
    display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: 6px 10px;
    padding: 14px 16px; border-bottom: 1px solid var(--border);
  }
  .table tbody tr:last-child { border-bottom: 0; }
  .table td { display: block; padding: 0 !important; border: 0; min-width: 0; }
  .table td.table__avatar { grid-column: 1; grid-row: 1 / span 2; width: auto; align-self: start; }
  .table td.table__name { grid-column: 2 / -1; white-space: normal; overflow-wrap: anywhere; }
  .table td:nth-child(3) { grid-column: 2 / -1; }
  .table td.table__role { grid-column: 2; }
  .table td:nth-child(5) { grid-column: 3; }
  .table td.table__actions { grid-column: 2 / -1; margin-top: 4px; }
  .table__buttons { justify-content: flex-start; }
  .table td.table__empty { grid-column: 1 / -1; padding: 28px 0 !important; }
}
</style>
