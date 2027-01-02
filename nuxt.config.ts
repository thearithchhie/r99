export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  // Client-rendered admin: auth token lives in localStorage and the API is
  // reached through a dev proxy, so render as an SPA.
  ssr: false,
  devtools: { enabled: false },
  css: ['~/assets/css/main.css', '~/assets/css/glass.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  typescript: { strict: true },

  // Forward API calls to the backend in dev. nitro strips the matched prefix,
  // so the target includes `/api` to rebuild the original path.
  nitro: {
    devProxy: {
      '/api': { target: 'http://localhost:8080/api', changeOrigin: true },
    },
  },

  app: {
    head: {
      title: 'Acme Admin',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' },
      ],
    },
  },
})
