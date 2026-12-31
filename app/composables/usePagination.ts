import type { Ref } from 'vue'

/** Client-side pagination over any reactive list. */
export function usePagination<T>(items: Ref<T[]>, perPage = 10) {
  const page = ref(1)
  const total = computed(() => items.value.length)
  const pageCount = computed(() => Math.max(1, Math.ceil(total.value / perPage)))

  // Keep the current page valid when the list shrinks (filters, deletes).
  watch(pageCount, (count) => {
    if (page.value > count) page.value = count
  })

  const start = computed(() => (page.value - 1) * perPage)
  const pageItems = computed(() => items.value.slice(start.value, start.value + perPage))
  const from = computed(() => (total.value === 0 ? 0 : start.value + 1))
  const to = computed(() => Math.min(start.value + perPage, total.value))

  const goTo = (n: number) => { page.value = Math.min(Math.max(1, n), pageCount.value) }
  const next = () => goTo(page.value + 1)
  const prev = () => goTo(page.value - 1)
  const reset = () => { page.value = 1 }

  return { page, total, pageCount, pageItems, from, to, goTo, next, prev, reset }
}
