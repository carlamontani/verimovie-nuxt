export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  runtimeConfig: {
    mongodbUri: process.env.MONGODB_URI,
    public: {
      omdbApiKey: process.env.OMDB_API_KEY,
    },
  },

  compatibilityDate: '2024-01-07',
})