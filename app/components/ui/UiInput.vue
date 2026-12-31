<script setup lang="ts">
const model = defineModel<string>({ default: '' })
const props = defineProps<{ label: string; placeholder?: string; type?: string }>()

const isPassword = computed(() => props.type === 'password')
const revealed = ref(false)
// Password fields toggle between password/text; everything else uses its type.
const inputType = computed(() =>
  isPassword.value ? (revealed.value ? 'text' : 'password') : (props.type ?? 'text'),
)
</script>

<template>
  <label class="field">
    <span class="sr-only">{{ label }}</span>
    <span v-if="$slots.icon" class="field__icon" aria-hidden="true"><slot name="icon" /></span>
    <input
      v-model="model"
      :type="inputType"
      :placeholder="placeholder"
      :class="['field__input', { 'field__input--icon': $slots.icon, 'field__input--reveal': isPassword }]"
    >
    <button
      v-if="isPassword"
      type="button"
      class="field__reveal"
      :aria-label="revealed ? 'Hide password' : 'Show password'"
      :aria-pressed="revealed"
      @click="revealed = !revealed"
    >
      {{ revealed ? 'Hide' : 'Show' }}
    </button>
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
.field__input--reveal { padding-right: 56px; }
.field__input::placeholder { color: var(--muted-foreground); }
.field__reveal {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  border: 0; background: transparent; cursor: pointer; padding: 4px 6px;
  font-size: 12px; font-weight: 500; color: var(--muted-foreground);
}
.field__reveal:hover { color: var(--foreground); }
</style>
