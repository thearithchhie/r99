<script setup lang="ts">
definePageMeta({ title: 'Dashboard' })
useHead({ title: 'Dashboard · Acme Admin' })

const { data } = await useUsers()
const users = computed(() => data.value?.users ?? [])
</script>

<template>
  <div class="page">
    <div>
      <h1 class="page__title">Dashboard</h1>
      <p class="page__subtitle">An overview of your workspace.</p>
    </div>
    <UserStats :users="users" />
    <UiCard class="cta">
      <div>
        <h2 class="cta__title">Manage users</h2>
        <p class="page__subtitle">Search, filter, edit and remove accounts.</p>
      </div>
      <NuxtLink to="/users" class="cta__link">Go to Users</NuxtLink>
    </UiCard>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 24px; }
.page__title { margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }
.page__subtitle { margin: 4px 0 0; color: var(--muted-foreground); }
.cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding: 20px; }
.cta__title { margin: 0; font-size: 16px; font-weight: 600; }
.cta__link {
  display: inline-flex; align-items: center; height: 40px; padding: 0 16px; border-radius: var(--radius);
  background: var(--primary); color: var(--primary-foreground); text-decoration: none; font-weight: 500;
}
</style>
