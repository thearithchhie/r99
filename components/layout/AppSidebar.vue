<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

interface NavItem { label: string; to: string; icon: string }
const nav: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z' },
  { label: 'Users', to: '/users', icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
  { label: 'Analytics', to: '/analytics', icon: 'M3 3v18h18M19 9l-5 5-4-4-3 3' },
  { label: 'Settings', to: '/settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.18V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-2.82-1.18l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.09 14H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.18-2.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.18l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.91 10H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' },
]
</script>

<template>
  <div>
    <div v-if="open" class="backdrop" aria-hidden="true" @click="emit('close')" />
    <aside :class="['sidebar', { 'sidebar--open': open }]" aria-label="Sidebar">
      <div class="sidebar__brand">
        <span class="sidebar__logo" aria-hidden="true">A</span>
        <span class="sidebar__brand-text">
          <strong>Acme Admin</strong>
          <small>Workspace</small>
        </span>
        <UiButton variant="ghost" size="icon" class="sidebar__close" aria-label="Close navigation" @click="emit('close')">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </UiButton>
      </div>
      <nav aria-label="Main">
        <p class="sidebar__section">Overview</p>
        <ul class="sidebar__list">
          <li v-for="item in nav" :key="item.to">
            <NuxtLink :to="item.to" class="sidebar__link" active-class="sidebar__link--active" @click="emit('close')">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="item.icon" /></svg>
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </aside>
  </div>
</template>

<style scoped>
.sidebar {
  position: fixed; inset: 0 auto 0 0; z-index: 40; width: var(--sidebar-width);
  display: flex; flex-direction: column; gap: 24px; padding: 20px 16px;
  background: var(--card); border-right: 1px solid var(--border);
  transform: translateX(-100%); transition: transform .2s ease;
}
.sidebar--open { transform: none; }
.backdrop { position: fixed; inset: 0; z-index: 30; background: rgb(9 9 11 / 0.4); }
.sidebar__brand { display: flex; align-items: center; gap: 10px; padding: 0 8px; }
.sidebar__logo {
  width: 32px; height: 32px; border-radius: 8px; flex: none;
  display: grid; place-items: center; background: var(--primary); color: var(--primary-foreground); font-weight: 700;
}
.sidebar__brand-text { display: flex; flex-direction: column; flex: 1; line-height: 1.3; }
.sidebar__brand-text small { color: var(--muted-foreground); font-size: 12px; }
.sidebar__section { margin: 0; padding: 0 12px 6px; font-size: 12px; color: var(--muted-foreground); }
.sidebar__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.sidebar__link {
  display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 0 12px;
  border-radius: var(--radius); color: var(--secondary-foreground); text-decoration: none;
}
.sidebar__link:hover { background: var(--muted); color: var(--foreground); }
.sidebar__link--active { background: var(--muted); color: var(--foreground); font-weight: 500; }

@media (min-width: 1024px) {
  .sidebar { transform: none; }
  .backdrop, .sidebar__close { display: none; }
}
</style>
