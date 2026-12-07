<script setup lang="ts">
const model = defineModel<string>({ default: '' })
defineProps<{ label: string; placeholder?: string; type?: string }>()
</script>

<template>
  <label class="field">
    <span class="sr-only">{{ label }}</span>
    <span v-if="$slots.icon" class="field__icon" aria-hidden="true"><slot name="icon" /></span>
    <input
      v-model="model"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :class="['field__input', { 'field__input--icon': $slots.icon }]"
    >
  </label>
</template>

<style scoped>
.field { position: relative; display: flex; width: 100%; }
.field__icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); display: flex; color: var(--muted-foreground); }
.field__input {
  width: 100%; height: 40px; padding: 0 12px;
  border: 1px solid var(--border); border-radius: var(--radius);
  background: var(--card); font-size: 14px;
}
.field__input--icon { padding-left: 36px; }
.field__input::placeholder { color: var(--muted-foreground); }
</style>
