<script setup lang="ts">
import type { User } from '~/types/user'

const props = defineProps<{ users: User[] }>()
const stats = computed(() => {
  const count = (s: User['status']) => props.users.filter(u => u.status === s).length
  return [
    { label: 'Total users', value: props.users.length, note: 'All accounts in workspace' },
    { label: 'Active', value: count('Active'), note: 'Can sign in' },
    { label: 'Inactive', value: count('Inactive'), note: 'No recent sign-in' },
    { label: 'Suspended', value: count('Suspended'), note: 'Access blocked' },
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
