<script setup lang="ts">
import type { ApiUser } from '~/types/user'

const props = defineProps<{ users: ApiUser[] }>()
const stats = computed(() => {
  const byStatus = (s: string) => props.users.filter(u => u.status?.toUpperCase() === s).length
  const byRole = (r: string) => props.users.filter(u => u.role?.toUpperCase() === r).length
  return [
    { label: 'Total users', value: props.users.length, note: 'All accounts' },
    { label: 'Active', value: byStatus('ACTIVE'), note: 'Can sign in' },
    { label: 'Inactive', value: byStatus('INACTIVE'), note: 'Access blocked' },
    { label: 'Admins', value: byRole('ADMIN'), note: 'Full access' },
  ]
})
</script>

<template>
  <div class="stats">
    <UiCard v-for="s in stats" :key="s.label" class="stat">
      <span class="stat__label">{{ s.label }}</span>
      <span class="stat__value">{{ s.value }}</span>
      <span class="stat__note">{{ s.note }}</span>
    </UiCard>
  </div>
</template>

<style scoped>
.stats { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); }
.stat { display: flex; flex-direction: column; gap: 6px; padding: 20px; }
.stat__label { color: var(--muted-foreground); font-size: 13px; font-weight: 500; }
.stat__value { font-size: 28px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.1; }
.stat__note { color: var(--muted-foreground); font-size: 12px; }
</style>
