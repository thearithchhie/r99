<script setup lang="ts">
import type { ApiUser } from '~/types/user'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ mode: 'create' | 'edit'; user?: ApiUser | null }>()
const emit = defineEmits<{
  submitCreate: [value: { name: string; phone: string; password: string }]
  submitEdit: [value: { name: string; phone: string }]
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const name = ref('')
const phone = ref('')
const password = ref('')
const error = ref('')
const saving = ref(false)

const title = computed(() => (props.mode === 'create' ? 'Add user' : 'Edit user'))

watch(open, (v) => {
  if (!dialog.value) return
  if (v && !dialog.value.open) {
    // Seed the fields each time the dialog opens.
    name.value = props.user?.name ?? ''
    phone.value = props.user?.phone ?? ''
    password.value = ''
    error.value = ''
    saving.value = false
    dialog.value.showModal()
  }
  if (!v && dialog.value.open) dialog.value.close()
})

// Let the parent flip `saving`/close; expose a helper for error display.
function fail(message: string) {
  error.value = message
  saving.value = false
}
defineExpose({ fail, setSaving: (v: boolean) => (saving.value = v) })

function onSubmit() {
  error.value = ''
  if (!name.value.trim() || !phone.value.trim()) {
    error.value = 'Name and phone are required.'
    return
  }
  if (props.mode === 'create' && password.value.length < 6) {
    error.value = 'Password must be at least 6 characters.'
    return
  }
  saving.value = true
  if (props.mode === 'create') {
    emit('submitCreate', { name: name.value.trim(), phone: phone.value.trim(), password: password.value })
  } else {
    emit('submitEdit', { name: name.value.trim(), phone: phone.value.trim() })
  }
}
</script>

<template>
  <dialog ref="dialog" class="dialog" @close="open = false">
    <h2 class="dialog__title">{{ title }}</h2>

    <form class="dialog__form" @submit.prevent="onSubmit">
      <label class="dialog__field">
        <span class="dialog__label">Full name</span>
        <UiInput v-model="name" label="Full name" placeholder="Jordan Lee" />
      </label>

      <label class="dialog__field">
        <span class="dialog__label">Phone</span>
        <UiInput v-model="phone" label="Phone" type="tel" placeholder="012 345 678" />
      </label>

      <label v-if="mode === 'create'" class="dialog__field">
        <span class="dialog__label">Password</span>
        <UiInput v-model="password" label="Password" type="password" placeholder="••••••••" />
      </label>

      <p v-if="error" class="dialog__error" role="alert">{{ error }}</p>

      <div class="dialog__actions">
        <UiButton type="button" variant="outline" @click="open = false">Cancel</UiButton>
        <UiButton type="submit" :disabled="saving">
          {{ saving ? 'Saving…' : mode === 'create' ? 'Create user' : 'Save changes' }}
        </UiButton>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.dialog {
  width: min(440px, calc(100vw - 32px)); padding: 24px;
  border: 1px solid var(--border); border-radius: var(--radius-lg);
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.12);
}
.dialog::backdrop { background: rgb(9 9 11 / 0.4); }
.dialog__title { margin: 0 0 16px; font-size: 18px; font-weight: 600; }
.dialog__form { display: flex; flex-direction: column; gap: 14px; }
.dialog__field { display: flex; flex-direction: column; gap: 6px; }
.dialog__label { font-size: 13px; font-weight: 500; color: var(--secondary-foreground); }
.dialog__error {
  margin: 0; padding: 10px 12px; border-radius: var(--radius); font-size: 13px;
  background: #fef2f2; color: #991b1b; border: 1px solid #fecaca;
}
.dialog__actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px; }
</style>
