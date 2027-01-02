<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Sign in · Acme Admin' })

const { login } = useAuth()

const phone = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function onSubmit() {
  error.value = ''
  loading.value = true
  try {
    await login(phone.value, password.value)
    await navigateTo('/')
  } catch (e: unknown) {
    const status = (e as { statusCode?: number }).statusCode
    error.value = status === 401
      ? 'Incorrect phone or password.'
      : 'Could not sign in. Check that the server is running and try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="login__card" @submit.prevent="onSubmit">
      <div class="login__brand">
        <span class="login__logo" aria-hidden="true">A</span>
        <div>
          <strong>Acme Admin</strong>
          <p class="login__sub">Sign in to your workspace</p>
        </div>
      </div>

      <label class="login__field">
        <span class="login__label">Phone</span>
        <UiInput v-model="phone" label="Phone" type="tel" placeholder="000-nin-bunrima" />
      </label>

      <label class="login__field">
        <span class="login__label">Password</span>
        <UiInput v-model="password" label="Password" type="password" placeholder="••••••••" />
      </label>

      <p v-if="error" class="login__error" role="alert">{{ error }}</p>

      <UiButton type="submit" class="login__submit" :disabled="loading">
        {{ loading ? 'Signing in…' : 'Sign in' }}
      </UiButton>
    </form>
  </div>
</template>

<style scoped>
.login { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--background); }
.login__card {
  width: min(380px, 100%); display: flex; flex-direction: column; gap: 16px;
  padding: 28px; background: var(--card); border: 1px solid var(--border);
  border-radius: var(--radius-lg); box-shadow: 0 10px 30px rgb(0 0 0 / 0.06);
}
.login__brand { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; }
.login__logo {
  width: 40px; height: 40px; border-radius: 10px; flex: none; display: grid; place-items: center;
  background: var(--primary); color: var(--primary-foreground); font-weight: 700; font-size: 18px;
}
.login__sub { margin: 2px 0 0; color: var(--muted-foreground); font-size: 13px; }
.login__field { display: flex; flex-direction: column; gap: 6px; }
.login__label { font-size: 13px; font-weight: 500; color: var(--secondary-foreground); }
.login__error {
  margin: 0; padding: 10px 12px; border-radius: var(--radius); font-size: 13px;
  background: #fef2f2; color: #991b1b; border: 1px solid #fecaca;
}
.login__submit { width: 100%; margin-top: 4px; }
</style>
