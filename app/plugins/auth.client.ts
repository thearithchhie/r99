// Restore the session from localStorage before the first route middleware runs.
export default defineNuxtPlugin(() => {
  useAuth().hydrate()
})
