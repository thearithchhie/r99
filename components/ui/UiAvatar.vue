<script setup lang="ts">
const props = defineProps<{ name: string; src?: string; size?: number }>()
const initials = computed(() => props.name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase())
</script>

<template>
  <span class="avatar" :style="{ width: `${size ?? 36}px`, height: `${size ?? 36}px` }">
    <img v-if="src" :src="src" :alt="name">
    <span v-else aria-hidden="true">{{ initials }}</span>
  </span>
</template>

<style scoped>
.avatar {
  display: inline-flex; align-items: center; justify-content: center; flex: none;
  border-radius: 999px; overflow: hidden;
  background: var(--muted); border: 1px solid var(--border);
  color: #3f3f46; font-size: 12px; font-weight: 600;
}
.avatar img { width: 100%; height: 100%; object-fit: cover; }
</style>
