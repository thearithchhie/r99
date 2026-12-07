<script setup lang="ts">
defineProps<{ title: string; crumbs?: string[] }>()
const emit = defineEmits<{ 'toggle-sidebar': [] }>()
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
      <UiButton variant="outline" size="icon" aria-label="Notifications">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
      </UiButton>
      <button type="button" class="header__account" aria-label="Account menu">JD</button>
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
.header__account {
  width: 40px; height: 40px; border: 0; border-radius: 999px; cursor: pointer;
  background: var(--primary); color: var(--primary-foreground); font-weight: 600;
}
@media (min-width: 640px) { .header { padding: 0 32px; } }
@media (min-width: 1024px) { .header__menu { display: none; } }
</style>
