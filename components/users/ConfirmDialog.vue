<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })
defineProps<{ title: string; description: string; confirmLabel?: string }>()
const emit = defineEmits<{ confirm: [] }>()

const dialog = ref<HTMLDialogElement | null>(null)
watch(open, (v) => {
  if (!dialog.value) return
  if (v && !dialog.value.open) dialog.value.showModal()
  if (!v && dialog.value.open) dialog.value.close()
})
</script>

<template>
  <dialog ref="dialog" class="dialog" @close="open = false">
    <h2 class="dialog__title">{{ title }}</h2>
    <p class="dialog__text">{{ description }}</p>
    <div class="dialog__actions">
      <UiButton variant="outline" @click="open = false">Cancel</UiButton>
      <UiButton variant="destructive" @click="emit('confirm'); open = false">{{ confirmLabel ?? 'Confirm' }}</UiButton>
    </div>
  </dialog>
</template>

<style scoped>
.dialog {
  width: min(420px, calc(100vw - 32px)); padding: 24px;
  border: 1px solid var(--border); border-radius: var(--radius-lg);
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.12);
}
.dialog::backdrop { background: rgb(9 9 11 / 0.4); }
.dialog__title { margin: 0 0 8px; font-size: 18px; font-weight: 600; }
.dialog__text { margin: 0 0 20px; color: var(--secondary-foreground); }
.dialog__actions { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
</style>
