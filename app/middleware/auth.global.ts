// Gate every route behind authentication; send guests to /login and bounce
// already-logged-in users away from /login.
export default defineNuxtRouteMiddleware((to) => {
  const { isLoggedIn } = useAuth()
  if (to.path !== '/login' && !isLoggedIn.value) {
    return navigateTo('/login')
  }
  if (to.path === '/login' && isLoggedIn.value) {
    return navigateTo('/')
  }
})
