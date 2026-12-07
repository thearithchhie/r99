<script setup lang="ts">
const props = defineProps<{ page: number; pageCount: number; from: number; to: number; total: number; noun?: string }>()
const emit = defineEmits<{ 'update:page': [value: number] }>()
const pages = computed(() => Array.from({ length: props.pageCount }, (_, i) => i + 1))
const go = (n: number) => emit('update:page', n)
</script>

<template>
  <div class="pagination">
    <p class="pagination__summary" aria-live="polite">
      Showing {{ from }}–{{ to }} of {{ total }} {{ total === 1 ? (noun ?? 'items').replace(/s$/, '') : (noun ?? 'items') }}
    </p>
    <nav class="pagination__controls" aria-label="Pagination">
      <UiButton variant="outline" size="sm" :disabled="page <= 1" @click="go(page - 1)">Previous</UiButton>
      <UiButton
        v-for="n in pages"
        :key="n"
        :variant="n === page ? 'default' : 'outline'"
        size="sm"
        class="pagination__page"
        :aria-current="n === page ? 'page' : undefined"
        :aria-label="`Page ${n}`"
        @click="go(n)"
      >
        {{ n }}
      </UiButton>
      <UiButton variant="outline" size="sm" :disabled="page >= pageCount" @click="go(page + 1)">Next</UiButton>
    </nav>
  </div>
</template>

<style scoped>
.pagination { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
.pagination__summary { margin: 0; color: var(--muted-foreground); font-size: 13px; }
.pagination__controls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.pagination__page { min-width: 36px; }
</style>
