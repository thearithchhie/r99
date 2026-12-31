<script setup lang="ts">
import type { ApiUser } from '~/types/user'

definePageMeta({ title: 'Users' })
useHead({ title: 'Users · Acme Admin' })

const { data, pending, error, refresh } = await useUsers()
const allUsers = computed(() => data.value?.users ?? [])

const errorMessage = computed(() => {
  const e = error.value as (Error & { statusCode?: number; data?: { message?: string } }) | null
  if (!e) return ''
  if (e.statusCode === 403) return "Your account doesn't have permission to view users."
  return e.data?.message || e.message || 'Failed to load users.'
})

// --- client-side search + filters over the fetched page ---
const search = ref('')
const role = ref('All')
const status = ref('All')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return allUsers.value.filter(u =>
    (!q || u.name.toLowerCase().includes(q) || u.phone.toLowerCase().includes(q))
    && (role.value === 'All' || u.role?.toUpperCase() === role.value)
    && (status.value === 'All' || u.status?.toUpperCase() === status.value),
  )
})

const { page, pageCount, pageItems, from, to, total, goTo, reset } = usePagination(filtered, 10)
watch([search, role, status], reset)

// --- create / edit ---
const formOpen = ref(false)
const formMode = ref<'create' | 'edit'>('create')
const formUser = ref<ApiUser | null>(null)
const formRef = ref<{ fail: (m: string) => void; setSaving: (v: boolean) => void } | null>(null)

function apiError(e: unknown, fallback: string) {
  const err = e as (Error & { data?: { message?: string } })
  return err?.data?.message || (e instanceof Error ? e.message : fallback)
}

function openNew() {
  formMode.value = 'create'
  formUser.value = null
  formOpen.value = true
}
function onEdit(user: ApiUser) {
  formMode.value = 'edit'
  formUser.value = user
  formOpen.value = true
}

async function onCreate(values: { name: string; phone: string; password: string }) {
  try {
    await createUser(values)
    formOpen.value = false
    lastAction.value = `${values.name} was created.`
    await refresh()
  } catch (e) {
    formRef.value?.fail(apiError(e, 'Failed to create user.'))
  }
}

async function onEditSubmit(values: { name: string; phone: string }) {
  const target = formUser.value
  if (!target) return
  try {
    await updateUser(target.uuid, values)
    formOpen.value = false
    lastAction.value = `${values.name} was updated.`
    await refresh()
  } catch (e) {
    formRef.value?.fail(apiError(e, 'Failed to update user.'))
  }
}

// --- delete ---
const confirmOpen = ref(false)
const pendingDelete = ref<ApiUser | null>(null)
const lastAction = ref('')

function onDelete(user: ApiUser) {
  pendingDelete.value = user
  confirmOpen.value = true
}
async function confirmDelete() {
  const target = pendingDelete.value
  if (!target) return
  try {
    await deleteUser(target.uuid)
    lastAction.value = `${target.name} was deleted.`
    await refresh()
  } catch (e) {
    lastAction.value = apiError(e, 'Failed to delete user.')
  } finally {
    pendingDelete.value = null
  }
}
</script>

<template>
  <div class="page">
    <div class="page__head">
      <div>
        <h1 class="page__title">Users</h1>
        <p class="page__subtitle">Manage team members, their roles and account status.</p>
      </div>
      <UiButton @click="openNew">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>
        Add user
      </UiButton>
    </div>

    <div v-if="error" class="alert" role="alert">{{ errorMessage }}</div>

    <UserStats :users="allUsers" />

    <UiCard class="panel">
      <div class="panel__toolbar">
        <UserFilters v-model:search="search" v-model:role="role" v-model:status="status" />
      </div>

      <p v-if="pending" class="panel__state">Loading users…</p>
      <UserTable v-else :users="pageItems" @edit="onEdit" @delete="onDelete" />

      <div v-if="!pending && pageCount > 1" class="panel__footer">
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

    <UserFormDialog
      ref="formRef"
      v-model:open="formOpen"
      :mode="formMode"
      :user="formUser"
      @submit-create="onCreate"
      @submit-edit="onEditSubmit"
    />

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
.panel__state { padding: 40px 20px; margin: 0; text-align: center; color: var(--muted-foreground); }
.alert {
  padding: 12px 16px; border-radius: var(--radius); font-size: 13px;
  background: #fef2f2; color: #991b1b; border: 1px solid #fecaca;
}
</style>
