<script setup lang="ts">
import type { User, UserRole, UserStatus } from '~/types/user'
import { sampleUsers } from '~/data/users'

definePageMeta({ title: 'Users' })
useHead({ title: 'Users · Acme Admin' })

const users = ref<User[]>([...sampleUsers])
const search = ref('')
const role = ref<UserRole | 'All'>('All')
const status = ref<UserStatus | 'All'>('All')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return users.value.filter(u =>
    (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    && (role.value === 'All' || u.role === role.value)
    && (status.value === 'All' || u.status === status.value),
  )
})

const { page, pageCount, pageItems, from, to, total, goTo, reset } = usePagination(filtered, 10)
watch([search, role, status], reset)

const pendingDelete = ref<User | null>(null)
const confirmOpen = ref(false)
const lastAction = ref('')

function onEdit(user: User) {
  lastAction.value = `Editing ${user.name} — hook this up to your edit form or route.`
}
function onDelete(user: User) {
  pendingDelete.value = user
  confirmOpen.value = true
}
function confirmDelete() {
  const target = pendingDelete.value
  if (!target) return
  users.value = users.value.filter(u => u.id !== target.id)
  lastAction.value = `${target.name} was deleted.`
  pendingDelete.value = null
}
</script>

<template>
  <div class="page">
    <div class="page__head">
      <div>
        <h1 class="page__title">Users</h1>
        <p class="page__subtitle">Manage team members, their roles and account status.</p>
      </div>
      <UiButton>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>
        Add user
      </UiButton>
    </div>

    <UserStats :users="users" />

    <UiCard class="panel">
      <div class="panel__toolbar">
        <UserFilters v-model:search="search" v-model:role="role" v-model:status="status" />
      </div>
      <UserTable :users="pageItems" @edit="onEdit" @delete="onDelete" />
      <div class="panel__footer">
        <UiPagination
          :page="page"
          :page-count="pageCount"
          :from="from"
          :to="to"
          :total="total"
          noun="users"
          @update:page="goTo"
        />
      </div>
    </UiCard>

    <p class="sr-only" role="status">{{ lastAction }}</p>

    <ConfirmDialog
      v-model:open="confirmOpen"
      title="Delete user?"
      :description="`${pendingDelete?.name ?? 'This user'} will lose access immediately. This can't be undone.`"
      confirm-label="Delete"
      @confirm="confirmDelete"
    />
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }
.page__head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }
.page__title { margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; }
.page__subtitle { margin: 4px 0 0; color: var(--muted-foreground); }
.panel { overflow: hidden; }
.panel__toolbar { padding: 16px 20px; border-bottom: 1px solid var(--border); }
.panel__footer { padding: 14px 20px; border-top: 1px solid var(--border); }
</style>
