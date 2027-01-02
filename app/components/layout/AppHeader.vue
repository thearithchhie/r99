<script setup lang="ts">
defineProps<{ title: string; crumbs?: string[] }>()
const emit = defineEmits<{ 'toggle-sidebar': [] }>()

const { user, logout } = useAuth()
const initials = computed(() => {
  const n = user.value?.name?.trim()
  if (!n) return 'U'
  return n.split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase()
})
</script>

<template>
  <header class="header">
    <div class="header__left">
      <UiButton variant="outline" size="icon" class="header__menu" aria-label="Open navigation" @click="emit('toggle-sidebar')">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </UiButton>
      <nav aria-label="Breadcrumb" class="header__crumbs">
        <template v-for="c in crumbs ?? []" :key="c">
          <span>{{ c }}</span><span aria-hidden="true">/</span>
        </template>
        <span class="header__current" aria-current="page">{{ title }}</span>
      </nav>
    </div>
    <div class="header__right">
      <span v-if="user" class="header__name">{{ user.name }}</span>
      <span class="header__account" :title="user?.name" aria-hidden="true">{{ initials }}</span>
      <UiButton variant="outline" size="sm" @click="logout()">Sign out</UiButton>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky; top: 0; z-index: 20;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  height: 64px; padding: 0 16px;
  background: rgb(255 255 255 / 0.9); backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}
.header__left, .header__right { display: flex; align-items: center; gap: 8px; min-width: 0; }
.header__crumbs { display: flex; align-items: center; gap: 8px; color: var(--muted-foreground); white-space: nowrap; overflow: hidden; }
.header__current { color: var(--foreground); font-weight: 500; }
.header__name { color: var(--secondary-foreground); font-size: 13px; }
.header__account {
  width: 36px; height: 36px; display: grid; place-items: center; border-radius: 999px;
  background: var(--primary); color: var(--primary-foreground); font-weight: 600; font-size: 13px; flex: none;
}
@media (min-width: 640px) { .header { padding: 0 32px; } }
@media (min-width: 1024px) { .header__menu { display: none; } }
@media (max-width: 520px) { .header__name { display: none; } }
@media (max-width: 420px) { .header__crumbs > :not(.header__current) { display: none; } }
</style>
