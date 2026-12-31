<script setup lang="ts">
import type { BadgeVariant } from '~/types/ui'

withDefaults(defineProps<{ variant?: BadgeVariant; dot?: boolean }>(), { variant: 'secondary', dot: false })
</script>

<template>
  <span :class="['badge', `badge--${variant}`]">
    <span v-if="dot" class="badge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex; align-items: center; gap: 6px;
  height: 24px; padding: 0 10px; border-radius: 999px; border: 1px solid;
  font-size: 12px; font-weight: 500; white-space: nowrap;
}
.badge__dot { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
.badge--solid { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }
.badge--secondary { background: var(--muted); color: var(--foreground); border-color: var(--border); }
.badge--outline { background: var(--card); color: #3f3f46; border-color: var(--border); }
.badge--success { background: #f0fdf4; color: #166534; border-color: #bbf7d0; }
.badge--neutral { background: var(--muted); color: #3f3f46; border-color: var(--border); }
.badge--danger { background: #fef2f2; color: #991b1b; border-color: #fecaca; }
.badge--success .badge__dot { background: #16a34a; }
.badge--neutral .badge__dot { background: #a1a1aa; }
.badge--danger .badge__dot { background: #dc2626; }
</style>
