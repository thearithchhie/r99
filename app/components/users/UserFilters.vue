<script setup lang="ts">
const search = defineModel<string>('search', { required: true })
const role = defineModel<string>('role', { required: true })
const status = defineModel<string>('status', { required: true })

const roleOptions = [
  { value: 'All', label: 'All roles' },
  { value: 'ADMIN', label: 'Admin' },
  { value: 'STAFF', label: 'Staff' },
]
const statusOptions = [
  { value: 'All', label: 'All statuses' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'INACTIVE', label: 'Inactive' },
]
</script>

<template>
  <div class="filters">
    <div class="filters__search">
      <UiInput v-model="search" type="search" label="Search users" placeholder="Search by name or phone…">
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
