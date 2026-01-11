<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar
      :is-logged-in="isLoggedIn"
      @show-login="showLoginModal = true"
      @logout="handleLogout"
    />

    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">
        My Favorites
      </h1>

      <div v-if="user">
        <p class="text-gray-600 mb-8">
          Welcome, <span class="font-semibold">{{ user.username }}</span>!
        </p>

        <div v-if="user.favoriteMovies && user.favoriteMovies.length > 0">
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            <NuxtLink
              v-for="movie in user.favoriteMovies"
              :key="movie.imdbID"
              :to="`/movie/${movie.imdbID}`"
              class="bg-white rounded-lg shadow hover:shadow-xl transition group"
            >
              <img
                :src="movie.poster !== 'N/A' ? movie.poster : '/no-poster.jpg'"
                :alt="movie.title"
                class="w-full rounded-t-lg"
              >
              <div class="p-4">
                <h3 class="font-bold text-gray-900 group-hover:text-violet-600 transition">
                  {{ movie.title }}
                </h3>
                <p class="text-sm text-gray-600">{{ movie.year }}</p>
              </div>
            </NuxtLink>
          </div>
        </div>

        <div
          v-else
          class="text-center py-20"
        >
          <p class="text-gray-500 text-xl mb-4">
            No favorites yet!
          </p>
          <NuxtLink
            to="/"
            class="text-violet-600 hover:underline font-semibold"
          >
            Browse movies to add favorites →
          </NuxtLink>
        </div>
      </div>
    </div>

    <LoginModal
      v-if="showLoginModal"
      @close="showLoginModal = false"
    />
  </div>
</template>

<script setup lang="ts">
const { isLoggedIn, user, logout, initAuth } = useAuth()

const showLoginModal = ref(false)
const router = useRouter()

const handleLogout = () => {
  logout()
  router.push('/')
}

onMounted(() => {
  initAuth()

  if (!isLoggedIn.value) {
    router.push('/')
  }
})
</script>
