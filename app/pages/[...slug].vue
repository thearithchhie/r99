<script setup lang="ts">
const route = useRoute()
const name = computed(() => {
  const s = String(route.params.slug?.[0] ?? 'Page')
  return s.charAt(0).toUpperCase() + s.slice(1)
})
definePageMeta({ title: 'Coming soon' })
</script>

<template>
  <UiCard class="soon">
    <h1>{{ name }}</h1>
    <p>This section isn’t built yet. Head to <NuxtLink to="/users">Users</NuxtLink> to see the finished page.</p>
  </UiCard>
</template>

<style scoped>
.soon { padding: 32px; }
.soon h1 { margin: 0 0 8px; font-size: 24px; }
.soon p { margin: 0; color: var(--secondary-foreground); }
.soon a { color: var(--foreground); font-weight: 500; }
</style>
