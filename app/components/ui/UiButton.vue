<script setup lang="ts">
type Variant = 'default' | 'outline' | 'ghost' | 'destructive'
type Size = 'sm' | 'md' | 'icon'

withDefaults(defineProps<{ variant?: Variant; size?: Size; type?: 'button' | 'submit' | 'reset' }>(), {
  variant: 'default',
  size: 'md',
  type: 'button',
})
</script>

<template>
  <button :type="type" :class="['btn', `btn--${variant}`, `btn--${size}`]">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border-radius: var(--radius); border: 1px solid transparent;
  font-weight: 500; white-space: nowrap; cursor: pointer;
  transition: background-color .15s, border-color .15s, color .15s;
}
.btn:disabled { opacity: .5; cursor: not-allowed; }
.btn--md { height: 40px; padding: 0 16px; }
.btn--sm { height: 34px; padding: 0 10px; font-size: 13px; }
.btn--icon { width: 40px; height: 40px; padding: 0; }
.btn--default { background: var(--primary); color: var(--primary-foreground); }
.btn--default:hover:not(:disabled) { background: #27272a; }
.btn--outline { background: var(--card); border-color: var(--border); color: var(--foreground); }
.btn--outline:hover:not(:disabled) { background: var(--muted); }
.btn--ghost { background: transparent; color: var(--secondary-foreground); }
.btn--ghost:hover:not(:disabled) { background: var(--muted); color: var(--foreground); }
.btn--destructive { background: var(--card); border-color: var(--destructive-border); color: var(--destructive); }
.btn--destructive:hover:not(:disabled) { background: #fef2f2; }
</style>
