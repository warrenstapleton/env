// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      exampleVariable: process.env.EXAMPLE_ENVIRONMENT_VARIABLE || 'default_value'
    }
  }
})
