<script setup lang="ts">
const sidebarOpen = ref(false)
const route = useRoute()
const title = computed(() => (route.meta.title as string | undefined) ?? 'Dashboard')
const crumbs = computed(() => (route.path === '/' ? [] : ['Dashboard']))
</script>

<template>
  <div class="shell">
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />
    <div class="shell__main">
      <AppHeader :title="title" :crumbs="crumbs" @toggle-sidebar="sidebarOpen = !sidebarOpen" />
      <main class="shell__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.shell { min-height: 100vh; }
.shell__content { padding: 24px 16px; max-width: 1240px; }
@media (min-width: 640px) { .shell__content { padding: 32px; } }
@media (min-width: 1024px) { .shell__main { padding-left: var(--sidebar-width); } }
</style>
