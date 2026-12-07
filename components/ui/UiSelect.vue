<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })
defineProps<{ label: string; options: { value: T; label: string }[] }>()
</script>

<template>
  <label class="select">
    <span class="select__label">{{ label }}</span>
    <span class="select__wrap">
      <select v-model="model" class="select__control">
        <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
      <svg class="select__chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    </span>
  </label>
</template>

<style scoped>
.select { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-foreground); }
.select__wrap { position: relative; display: inline-flex; }
.select__control {
  appearance: none; height: 40px; padding: 0 32px 0 12px; min-width: 140px;
  border: 1px solid var(--border); border-radius: var(--radius);
  background: var(--card); color: var(--foreground); font-size: 14px; cursor: pointer;
}
.select__chevron { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); pointer-events: none; color: var(--muted-foreground); }
</style>
